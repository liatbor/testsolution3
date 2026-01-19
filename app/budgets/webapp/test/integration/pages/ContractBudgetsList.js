sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'contractManagement.budgets.budgets',
            componentId: 'ContractBudgetsList',
            contextPath: '/ContractBudgets'
        },
        CustomPageDefinitions
    );
});