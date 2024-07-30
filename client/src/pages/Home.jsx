import React, { useEffect, useState } from "react";
import Web3 from "web3";

import useAuth from "../hooks/useAuth";
import useUser from "../hooks/useUser";

export default function Home() {
  const { user } = useAuth();
  const getUser = useUser();

  const [balance, setBalance] = useState(null);
  const [error, setError] = useState(null);

  const getEthBalance = async (ethAddress) => {
    if (window.ethereum) {
      const web3 = new Web3(window.ethereum);
      try {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        if (web3.utils.isAddress(ethAddress)) {
          const balanceWei = await web3.eth.getBalance(ethAddress);
          const balanceEth = web3.utils.fromWei(balanceWei, "ether");
          return balanceEth;
        } else {
          throw new Error("Invalid Ethereum address");
        }
      } catch (error) {
        throw new Error(
          "User denied account access or other error: " + error.message
        );
      }
    } else {
      throw new Error("MetaMask is not installed");
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  useEffect(() => {
    const fetchBalance = async (address) => {
      try {
        const balance = await getEthBalance(address);
        setBalance(balance);
      } catch (err) {
        setError(err.message);
      }
    };

    if (user?.eth_address) {
      fetchBalance(user?.eth_address);
    }
  }, [user?.eth_address]);

  console.log("ETH Error: ", error);

  return (
    <div className="container mt-3">
      <h2>
        <div className="row">
          <div className="mb-12">
            {user?.email !== undefined
              ? `List user Ethereum balance: ${
                  balance !== null ? balance : "Loading..."
                }`
              : "Please login first"}
          </div>
        </div>
      </h2>
    </div>
  );
}
