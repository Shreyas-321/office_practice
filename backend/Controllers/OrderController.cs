using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

using OrderRepo.Service;
using System.Threading.Tasks;


namespace OrderRepo.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    public class OrderController : ControllerBase
    {

        private readonly IOrderService _orderService;



        public OrderController(IOrderService orderService)
        {
            _orderService = orderService;

        }
        
        [HttpGet]
        [Authorize]
        public async Task<IActionResult> Get()
        {
            var rec = await _orderService.getOrders();
            return Ok(rec);
        }
        [HttpGet("{orderNumber}")]
        [Authorize]
        public async Task<IActionResult> GetById(int orderNumber)
        {
            var rec = await _orderService.getOrderByNumber(orderNumber);
            return Ok(rec);
        }
        [HttpPost]
        [Authorize]
        public async Task<IActionResult> addOrderAsync( Order order)
        {
            if (order == null)
            {
                return BadRequest("not fount");
            }
            await _orderService.addOrder(order);
            return Ok(order);
        }
        [HttpDelete("{orderNumber}")]
        [Authorize]
        public async Task<IActionResult> DeleteOrder(int orderNumber)
        {
            await _orderService.deleteOrder(orderNumber);

            return Ok();
        }
        [HttpPut("{orderNumber}")]
        [Authorize]
        public async Task<IActionResult> UpdateOrder(int orderNumber, Order order)
        {

            var updatedOrder = await _orderService.UpdateOrder(order);
            return Ok(order);

        }
    }

    }


