using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using OrderRepo.Models;
using OrderRepo.Service;
using System.ComponentModel;

namespace OrderRepo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        
        private readonly IOrderService _Orderservice;
        public LoginController(IOrderService orderService)
        {
            _Orderservice = orderService;                        //IOrderService _orderService=new OrderService();
        }
        [HttpPost]
        public async Task<IActionResult> Login([FromBody] login log)
        {

            var res = await _Orderservice.authlogin(log.username, log.password);
            if (res == null)
            {
                return Unauthorized("Invalid credentials");
            }
            return Ok(new { token = res });

        }
    }
}
