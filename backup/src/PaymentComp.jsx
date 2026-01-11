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
            tokenAddress="0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
            seller="0x7a8EAB2679eCC16C3Ba0F677098c5010618A677A"
            title="Checkout USDC"
        />
    );
}

export default PaymentComponent;
