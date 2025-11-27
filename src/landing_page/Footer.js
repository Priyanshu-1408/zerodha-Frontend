import React from "react";

function Footer() {
  return (
    <footer  style={{ backgroundColor: "rgb(240, 240 , 240)" }}>
    <div
      className="container border-top mt-5"
      
    >
      <div className="row mt-5">
        <div className="col">
          <img
            src="media/images/logo.svg"
            style={{ width: "50%" }}
            alt="Logo"
          ></img>
          <p className="text-decoration-none text-secondary">
            &copy; 2010 - 2025, Not Zerodha Broking Ltd. All rights reserved.
          </p>
        </div>
        <div className="col">
          <p>Campany</p>
          <a href="" className="text-decoration-none text-secondary">About</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Products</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Pricing</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Referral programme</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary" >Careers</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Zerodha. tech</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Press & media</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Zerodha cares (CSR)</a>
        </div>
        <div className="col">
          <p>Support</p>
          <a href="" className="text-decoration-none text-secondary">Contact</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Support portal</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Z-connect blog</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">List of charges</a>
          <br></br>
          <a href="" className="text-decoration-none text-secondary">Downloads & resources</a>
        </div>
        <div className="col">
          <p>Account</p>
          <a href="" className="text-decoration-none text-secondary">Open an account</a>
          <br />
          <a href="" className="text-decoration-none text-secondary">Fund transfer</a>
          <br />
          <a href="" className="text-decoration-none text-secondary">60 day challenge</a>
        </div>
      </div>
      <div className="mt-5  text-muted" style={{ fontSize: "14px" }}>
        <p>
          Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
          no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
          Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered
          Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony,
          Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078,
          Karnataka, India. For any complaints pertaining to securities broking
          please write to <span style={{ color: "blue" }}>complaints@zerodha.com</span>, for DP related to
          <span style={{ color: "blue" }}> dp@zerodha.com</span>. Please ensure you carefully read the Risk Disclosure
          Document as prescribed by SEBI | ICF
        </p>
        <p>
          Procedure to file a complaint on <span style={{ color: "blue" }}>SEBI SCORES</span>: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances
        </p>
        <p><span style={{ color: "blue" }}>Smart Online Dispute Resolution | Grievances Redressal Mechanism</span></p>
        <p>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p>
          Attention investors: 1) Stock brokers can accept securities as margins
          from clients only by way of pledge in the depository system w.e.f
          September 01, 2020. 2) Update your e-mail and phone number with your
          stock broker / depository participant and receive OTP directly from
          depository on your e-mail and/or mobile number to create pledge. 3)
          Check your securities / MF / bonds in the consolidated account
          statement issued by NSDL/CDSL every month.
        </p>
        <p>
          India's largest broker based on networth as per NSE. <span style={{ color: "blue" }}>NSE broker
          factsheet</span>
        </p>
        <p>
          "Prevent unauthorised transactions in your account. Update your mobile
          numbers/email IDs with your stock brokers. Receive information of your
          transactions directly from Exchange on your mobile/email at the end of
          the day. Issued in the interest of investors. KYC is one time exercise
          while dealing in securities markets - once KYC is done through a SEBI
          registered intermediary (broker, DP, Mutual Fund etc.), you need not
          undergo the same process again when you approach another
          intermediary." Dear Investor, if you are subscribing to an IPO, there
          is no need to issue a cheque. Please write the Bank account number and
          sign the IPO application form to authorize your bank to make payment
          in case of allotment. In case of non allotment the funds will remain
          in your bank account. As a business we don't give stock tips, and have
          not authorized anyone to trade on behalf of others. If you find anyone
          claiming to be part of Zerodha and offering such services, please
          create a ticket here.
        </p>
      </div>
    </div>
    </footer>
  );
}

export default Footer;
