export interface OrderModel {
    orderNumber: number;
  operation: string;
  orderDate: string;
  billToContact: string;
  attention: string;
  businessSource: string;
  orderType: string;
  approvedAttorney: boolean;
  amount: number;
  re1: string;
  re2: string;
  riskLocation: {
    state: string;
    addressLine1: string;
    addressLine2?: string;
    addressLine3?: string;
    city: string;
    zip: string;
    countyCode: string;
    cityCode: string;
    parcel: string;
    propertyType: string;
    briefLegal?: string;
  };
}