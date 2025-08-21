using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Graph;
using Microsoft.Identity.Web.Resource;
using System.Security.Claims;

namespace Desafio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
[RequiredScope(RequiredScopesConfigurationKey = "AzureAd:Scopes")]
public class TenantInfoController : ControllerBase
{
    private readonly GraphServiceClient _graphServiceClient;

    public TenantInfoController(GraphServiceClient graphServiceClient)
    {
        _graphServiceClient = graphServiceClient;
    }

    [HttpGet("user")]
    public IActionResult GetAuthenticatedUserInfo()
    {
        var userInfo = new
        {
            Name = User.FindFirstValue(ClaimTypes.Name) ?? User.FindFirstValue("name"),
            TenantId = User.FindFirstValue("http://schemas.microsoft.com/identity/claims/tenantid")
        };
        return Ok(userInfo);
    }

    [HttpGet("users")]
    public async Task<IActionResult> GetTenantUsers()
    {
        var users = await _graphServiceClient.Users.GetAsync(config =>
        {
            config.QueryParameters.Select = new string[] { "displayName", "id", "userPrincipalName" };
        });
        return Ok(users?.Value);
    }

    [HttpGet("groups")]
    public async Task<IActionResult> GetTenantGroups()
    {
        var groups = await _graphServiceClient.Groups.GetAsync(config =>
        {
            config.QueryParameters.Select = new string[] { "displayName", "id", "description" };
        });
        return Ok(groups?.Value);
    }

    [HttpGet("signins")]
    public async Task<IActionResult> GetRecentSignIns()
    {
        var since = DateTime.UtcNow.AddDays(-7);
        var signIns = await _graphServiceClient.AuditLogs.SignIns.GetAsync(config =>
        {
            config.QueryParameters.Filter = $"createdDateTime ge {since:yyyy-MM-ddTHH:mm:ssZ}";
            config.QueryParameters.Orderby = new string[] { "createdDateTime DESC" };
        });
        return Ok(signIns?.Value);
    }
}