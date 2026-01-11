import React from "react";
import { CheckoutWidget } from "thirdweb/react";
import { ethereum } from "thirdweb/chains";
import { client } from "./client/thirdwebClient";

function PaymentComponent() {
    return (
        <CheckoutWidget
            client={client}
            chain={ethereum}
            amount={"0.01"}
            tokenAddress="0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"
            seller="0x7a8EAB2679eCC16C3Ba0F677098c5010618A677A"
            title="Checkout USDC"
        />
    );
}

export default PaymentComponent;
