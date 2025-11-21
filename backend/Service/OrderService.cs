using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using OrderRepo.Data;
using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;



namespace OrderRepo.Service
{

    public interface IOrderService
    {
      
        Task<Order> addOrder(Order order);
        Task<Order> UpdateOrder(Order order);
        Task deleteOrder(int orderNumber);
        Task<Order> getOrderByNumber(int orderNumber);
        Task<List<Order>> getOrders();
        Task<string> authlogin(string username, string password);



    }

    public class OrderService : IOrderService
    {
        private readonly string _secretKey = "this_is_your_super_secret_key_123";
        private readonly string _issuer = "yourapp";
        private readonly string _audience = "yourapp";

        private readonly OrderDbContext _context;
       

        public OrderService(OrderDbContext context)
        {
            _context = context;
            
        }

       

        public async Task<Order> addOrder(Order order)
        {

            var exists = await _context.orders.AnyAsync(o => o.orderNumber == order.orderNumber);

            _context.orders.AddAsync(order);
            await _context.SaveChangesAsync();
            return order;

        }

        public async Task deleteOrder(int orderNumber)
        {
            var rec = await _context.orders.FirstOrDefaultAsync(o => o.orderNumber == orderNumber);
            if (rec != null)
            {
                _context.orders.Remove(rec);
                await _context.SaveChangesAsync();
            }
            else
            {
                Console.WriteLine("Record not found");
            }
        }


        public async Task<Order> getOrderByNumber(int orderNumber)
        {
            var rec = await _context.orders.FirstOrDefaultAsync(o => o.orderNumber == orderNumber);
            if (rec != null)
            {
                return rec;
            }
            return null;
        }

        public async Task<List<Order>> getOrders()
        {
            return await _context.orders.ToListAsync<Order>();
        }

        public async Task<Order> UpdateOrder(Order order)
        {
          var   rec = await _context.orders.FirstOrDefaultAsync(o => o.orderNumber == order.orderNumber);
            if (rec != null)
            {
                rec.operation = order.operation;
                rec.amount = order.amount;
                rec.orderDate = order.orderDate;
                rec.orderType = order.orderType;
                rec.riskLocation.addressLine1 = order.riskLocation.addressLine1;
                rec.riskLocation.state = order.riskLocation.state;
                await _context.SaveChangesAsync();
            }
            return null;
        }
        public async Task<string> authlogin(string username, string password)
        {
            if (username == "shreyas@123" && password == "123123")
            {

               var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.UTF8.GetBytes(_secretKey);

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.Name, username)
            }),
            Expires = DateTime.UtcNow.AddHours(1),

          
            Issuer = _issuer,
            Audience = _audience,

            SigningCredentials = new SigningCredentials(
                new SymmetricSecurityKey(key),
                SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
            }

            return null;

        }
    }
    }

