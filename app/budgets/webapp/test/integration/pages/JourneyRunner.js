sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"contractManagement/budgets/budgets/test/integration/pages/ContractBudgetsList",
	"contractManagement/budgets/budgets/test/integration/pages/ContractBudgetsObjectPage"
], function (JourneyRunner, ContractBudgetsList, ContractBudgetsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('contractManagement/budgets/budgets') + '/test/flpSandbox.html#contractManagementbudgetsbudge-tile',
        pages: {
			onTheContractBudgetsList: ContractBudgetsList,
			onTheContractBudgetsObjectPage: ContractBudgetsObjectPage
        },
        async: true
    });

    return runner;
});

