const { queryRef, executeQuery, validateArgsWithOptions, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'default',
  service: 'dba-team-online-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const allPollsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'AllPolls');
}
allPollsRef.operationName = 'AllPolls';
exports.allPollsRef = allPollsRef;

exports.allPolls = function allPolls(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(allPollsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;
