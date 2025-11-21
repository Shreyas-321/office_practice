using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class RiskLocation
{
    [Required]
    public string state { get; set; }
    [Required]
    public string addressLine1 { get; set; }
    public string addressLine2 { get; set; }
    public string addressLine3 { get; set; }
    [Required]
    public string city { get; set; }
    [Required]
    public string zip { get; set; }
    [Required]
    public string countyCode { get; set; }
    [Required]
    public string cityCode { get; set; }
    [Required]
    public string parcel { get; set; }
    [Required]
    public string propertyType { get; set; }
    public string briefLegal { get; set; }
}

[Table("Orderlist")]
public class Order
{
    [Key]
    public int Id { get; set; }

    [Required]
    public int orderNumber { get; set; }
    [Required]
    public string operation { get; set; }
    [Required]
    [DisplayFormat(DataFormatString = "{0:MM/dd/yyyy}")]
    public DateTime orderDate { get; set; }
    [Required]
    public string billToContact { get; set; }
    [Required]
    public string attention { get; set; }
    [Required]
    public string businessSource { get; set; }
    [Required]
    public string orderType { get; set; }
    [Required]
    public bool approvedAttorney { get; set; }
    [Required]
    public decimal amount { get; set; }
    [Required]
    public string re1 { get; set; }
    [Required]
    public string re2 { get; set; }

    public RiskLocation riskLocation { get; set; } 
}
