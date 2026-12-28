
context('Export Advanced Pricing Google Drive 5',() => {
    it('export - advnaced pricing - google drive - new job', () => {
        //login
        cy.loginToAdminPanel('ee')

        //go to import page
        cy.get('.item-export-job').find('a').as('goToExportPageLink')
        cy.get('@goToExportPageLink').click({force:true})

        //go to new job page
        cy.get('#add').as('addJobButton')
        cy.get('@addJobButton').click({force:true})

        //specify general section
        cy.get('.general_is_active',{timeout: 60000}).find('.admin__actions-switch-label').as('generalIsActive')
        cy.get('@generalIsActive').click({force:true})
        cy.get('.general_title ').find('input')
            .type('Advanced Pricing Export - google drive')
            .should('have.value', 'Advanced Pricing Export - google drive')

        //specify Export Settings section
        cy.get('.settings_entity').find('select').as('settingsEntity')
        cy.get('@settingsEntity').select('advanced_pricing',{force:true})

        //specify Export Behavior section
        cy.get('.behavior_behavior_field_file_format').find('select').as('fileFormat')
        cy.get('@fileFormat').select('xlsx',{force:true});

        //specify Import Source section
        cy.get('[data-index="export_source_entity"]').find('select').select('googledrive')
        cy.get('[data-index="export_source_googledrive_file_path"]').find('input')
            .type('new/advanced-pricing-google-drive-test.xlsx',{force:true})
            .should('have.value','new/advanced-pricing-google-drive-test.xlsx')

        //save and run process
        cy.get('#save_and_run').click({force:true})
        cy.get('.run').click()

        //check Export results
        cy.consoleExportResult('Entity advanced_pricing')
    })
})
