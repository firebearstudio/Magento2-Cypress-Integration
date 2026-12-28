
context('Import Products Images Remove All Images Enabled 3',{ retries: 0 }, () => {
    it('import - products - images - remove - all - images - enabled - specific store view', () => {
        //login
        cy.loginToAdminPanel('ee')

        //go to import page
        cy.get('.item-import-job').find('a').as('goToImportPageLink')
        cy.get('@goToImportPageLink').click({force:true})

        //go to new job page
        cy.get('#add').as('addJobButton')
        cy.get('@addJobButton').click()

        //specify general section
        cy.generalImportSectionWithoutReIndex('Product Import - remove all images enabled - specific store view')

        //specify Import Settings section
        cy.get('.fieldset_settings').find('.fieldset-wrapper-title').as('fieldsetSettings')
        cy.get('@fieldsetSettings').click()
        cy.get('.settings_entity').find('select').as('settingsEntity')
        cy.get('@settingsEntity').select('catalog_product',{force:true});

        //enable remove all images 
        cy.get('[data-index="remove_images"]').find('.admin__actions-switch-label').as('removeAllImagesEnabled')
        cy.get('@removeAllImagesEnabled').click()
        cy.get('[data-index="remove_images_dir"]').find('.admin__actions-switch-label').as('removeImagesDirEnabled')
        cy.get('@removeImagesDirEnabled').click()
        cy.get('[data-index="image_resize"]').find('.admin__actions-switch-label').as('resizeImagesEnabled')
        cy.get('@resizeImagesEnabled').click()

        //specify Import Behavior section
        cy.get('.fieldset_behavior').find('.fieldset-wrapper-title').as('fieldsetBehaviour')
        cy.get('.behavior_behavior').find('select').as('behaviorBehavior')
        cy.get('@behaviorBehavior').select('append',{force:true});

        //specify Import Source section
        cy.fileSource('pub/media/importexport/test/test_images_first.csv')
       
        //validate Import file
        cy.get('.source_check_button').click()
        cy.get('.fieldset_source').contains('File validated successfully',{timeout: 60000})

        //save and run process
        cy.get('#save_and_run').click({force:true})
        cy.get('.run').click()

        //check Import results
        cy.consoleImportResultWithoutReIndex('Entity catalog_product')
        cy.get('#debug-run').contains('Wrong URL/path used for attribute _media_image').should('not.exist')
        cy.get('#debug-run').contains('Wrong URL/path used for attribute image').should('not.exist')
        cy.get('#debug-run').contains('Wrong URL/path used for attribute small_image').should('not.exist')
        cy.get('#debug-run').contains('Wrong URL/path used for attribute thumbnail').should('not.exist')
        cy.get('#debug-run').contains('Wrong URL/path used for attribute swatch_image').should('not.exist')
  
        //check that products were created
        cy.get('#menu-magento-catalog-catalog').find('.item-catalog-products').find('a').as('goToProductsGrid')
        cy.get('@goToProductsGrid').click({force:true})
        cy.get('[data-bind="collapsible: {openClass: false, closeOnOuter: false}"]',{timeout: 10000}).find('button').as('filtersButton')
        cy.get('@filtersButton').click({force:true})
        cy.get('[name="sku"]').invoke('val', 'fruit').trigger('change',{force:true})
        cy.get('[name="store_id"]').select('1',{force:true})
        cy.get('[data-bind="i18n: \'Apply Filters\'"]',{timeout: 10000}).as('applyFiltersButton')
        cy.get('@applyFiltersButton').click({force:true})
    
        //check that weight doesn't have a value
        cy.get('.admin__data-grid-outer-wrap').contains('fruit1',{timeout: 20000})
        cy.get('.admin__data-grid-outer-wrap').contains('fruit1').click({force:true});

        //check that old images were deleted and new images were imported and roles were applied on specific store view
        cy.get('[data-index="gallery"]',{timeout: 30000}).find('.fieldset-wrapper-title').click({force:true});
        cy.get('#media_gallery_content').find('[src="https://ee.magelogger.com/media/catalog/product/9/1/91d542037fa28865ae1af3690af77aa112ba898c0e1b55a42dca20d348b3a1f7.png"]',{timeout: 30000}).should('not.exist')
        cy.get('#media_gallery_content').find('[src="https://ee.magelogger.com/media/catalog/product/e/8/e89bdd6fa5b36b2cd0845b10710c97bd8caf96b4cbd8722d0e90fe348f645438.png"]',{timeout: 10000}).click()
        // cy.get('.multiselect-alt').find('.selected').contains('Base')
        // cy.get('.multiselect-alt').find('.selected').contains('Small')
        // cy.get('.multiselect-alt').find('.selected').contains('Thumbnail')
        // cy.get('.multiselect-alt').find('.selected').contains('Swatch')
        // cy.get('[aria-labelledby="modal-title-25"]').find('button').click({force:true})

        //reset active filters in the product grid
        cy.get('#back').click({force:true})
        cy.resetActiveFilters({timeout: 10000})
    })
})
