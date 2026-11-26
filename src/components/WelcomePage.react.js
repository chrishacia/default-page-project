// @flow

import * as React from 'react';
import DomainDetails from './DomainDetails.react';

import {domains} from '../data/domains';
import {useState} from 'react';

type Props = $ReadOnly<{}>;

export default function WelcomePage(props: Props): React.MixedElement {
  const host = window.location.hostname;
  const [confirmedDomain, setConfirmedDomain] = useState<?string>(null);
  const pagePath = window.location.pathname.split('/').pop();

  const pagePathWhitelist = ['reserved', 'unknown'];
  if (pagePath && !pagePathWhitelist.includes(pagePath)) {
    if (Object.keys(domains).includes(host)) {
      setConfirmedDomain(host);
      // if (domains[host].redirects !== '') {
      //   console.log('redirect 1');
      //   setTimeout(() => {
      //     window.location.href = domains[host].redirects;
      //   }, 3000);
      //   return (
      //     <div>
      //       Redirecting to
      //       <a href={domains[host].redirects}>{domains[host].redirects}</a>
      //     </div>
      //   );
      // }

      //   if (domains[host].reserved === true) {
      //     console.log('redirect 2');
      //     setTimeout(() => {
      //       window.location.href = '/reserved';
      //     }, 1000);
      //     return <div />;
      //   }

      //   if (confirmedDomain == null) {
      //     console.log('redirect 2');
      //     setTimeout(() => {
      //       window.location.href = '/unknown';
      //     }, 1000);
      //     return <div />;
      //   }
    }
  }

  return (
    <div id="main-wrapper">
      <div className="container-fluid px-0">
        <div className="row g-0 min-vh-100">
          <div className="col-lg-7 d-flex flex-column bg-dark">
            <div className="container py-5 px-4 px-lg-5 my-auto">
              <div className="row">
                <div className="col-12 text-center mx-auto">
                  <h1 className="text-14 bg-primary d-inline-block fw-700 rounded px-4 mb-4">
                    For Sale!
                  </h1>
                  <h2 className="text-16 fw-700 text-white mb-4">
                    MyDomain.com
                  </h2>
                  <h3 className="text-white fw-400 mb-4">
                    Estimated value
                    <span className="badge bg-success text-7 fw-600 ms-2">
                      $650
                    </span>
                  </h3>
                  <p className="text-4 text-white-50 mb-4">
                    12 Years old premium domain name available for instantly
                    purchase. Invest in a premium domain name to launch your
                    brand.
                  </p>
                </div>
              </div>

              <div className="row justify-content-center mt-3">
                <div className="col-6 col-sm-4 mb-4 mb-md-0">
                  <div className="featured-box text-center">
                    <h4 className="text-10 text-white fw-600 mb-0">1250</h4>
                    <p className="text-light mb-0">Alexa Rank</p>
                  </div>
                </div>
                <div className="col-6 col-sm-4 mb-4 mb-md-0">
                  <div className="featured-box text-center">
                    <h4 className="text-10 text-white fw-600 mb-0">3500+</h4>
                    <p className="text-light mb-0">Total Back Links</p>
                  </div>
                </div>
                <div className="col-6 col-sm-4 mt-md-0">
                  <div className="featured-box text-center">
                    <h4 className="text-10 text-white fw-600 mb-0">125K</h4>
                    <p className="text-light mb-0">Page Views</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="container pb-3 px-lg-4">
              <div className="row text-white">
                <div className="col-sm-6 col-md-4 d-flex align-items-center justify-content-center justify-content-md-start">
                  <span className="text-5 me-2">
                    <i className="fas fa-phone-alt" />
                  </span>
                  (+91) 11-2142-566
                </div>
                <div className="col-sm-6 col-md-4 d-flex align-items-center justify-content-center mt-2 mt-sm-0">
                  <span className="text-5 me-2">
                    <i className="fas fa-envelope" />
                  </span>
                  <a
                    className="text-white btn-link text-decoration-none"
                    href="mailto:info@mydomain.com">
                    info@mydomain.com
                  </a>
                </div>
                <div className="col-md-4 d-flex align-items-center justify-content-center justify-content-md-end mt-2 mt-md-0">
                  <span className="text-5 me-2">
                    <i className="fas fa-globe" />
                  </span>
                  <a
                    className="text-white btn-link text-decoration-none"
                    data-bs-toggle="modal"
                    data-bs-target="#more-domains"
                    href="#none">
                    More Domains
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5 d-flex flex-column bg-dark-2 text-center">
            <div className="container my-auto py-5 pt-lg-4 pb-lg-2">
              <div className="row mx-0">
                <div className="col-11 col-lg-10 mx-auto">
                  <h3 className="mb-3 fw-600 text-white">Make Your offer</h3>
                  <p className="text-black-50 text-white-50 mb-4">
                    Please complete the form below and the seller will receive
                    your message.
                  </p>

                  <form
                    id="contact-form"
                    className="form-dark"
                    action="php/mail.php"
                    method="post">
                    <div className="icon-group position-relative mb-3">
                      <input
                        name="name"
                        type="text"
                        className="form-control"
                        required
                        placeholder="Enter Your Name"
                      />
                      <span className="icon-inside">
                        <i className="fas fa-user" />
                      </span>
                    </div>
                    <div className="icon-group position-relative mb-3">
                      <input
                        name="email"
                        type="email"
                        className="form-control"
                        required
                        placeholder="Enter Your Email"
                      />
                      <span className="icon-inside">
                        <i className="fas fa-envelope" />
                      </span>
                    </div>
                    <div className="icon-group position-relative mb-3">
                      <input
                        name="offer"
                        type="number"
                        className="form-control"
                        required
                        placeholder="Enter Your Offer"
                      />
                      <span className="icon-inside">
                        <i className="fas fa-dollar-sign" />
                      </span>
                    </div>
                    <div className="d-grid mt-4">
                      <button
                        id="submit-btn"
                        className="btn btn-primary"
                        type="submit">
                        Send My Offer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="container">
              <p className="text-2 text-light mb-2">
                &copy; 2021 <a href="#na">MyDomain.com</a>. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
