const core = require('@actions/core'); 
try 
{
  const firstname = core.getInput('firstname'); 
  const lastname = core.getInput('lastname');
  console.log(`Bonjour ${firstname} & ${lastname}`);
} 
catch (error) 
{
  core.setFailed(error.message);  
}
