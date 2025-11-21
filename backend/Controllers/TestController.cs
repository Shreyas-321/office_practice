using Microsoft.AspNetCore.Mvc;
using OrderRepo.Service;

namespace OrderRepo.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class TestController : ControllerBase
    {
        private readonly RandomService _s1;
        private readonly RandomService _s2;

        public TestController(RandomService s1, RandomService s2)
        {
            _s1 = s1;
            _s2 = s2;
        }

        [HttpGet]
        public string Get() => $"{_s1.Id} / {_s2.Id}";
    }

}

