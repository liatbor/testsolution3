sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'contractManagement.budgets.budgets',
            componentId: 'ContractBudgetsObjectPage',
            contextPath: '/ContractBudgets'
        },
        CustomPageDefinitions
    );
});