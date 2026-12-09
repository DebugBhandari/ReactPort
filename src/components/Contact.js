import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icon } from "@fortawesome/fontawesome-svg-core/import.macro";

export const Contact = () => {
  const email = "bhandarideepakdev@gmail.com";
  const phoneNumber = "+358451952666";
  const [serverState, setServerState] = useState({
    submitting: false,
    status: null
  });
  const [copyStatus, setCopyStatus] = useState("");

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopyStatus("Phone number copied");
    } catch {
      setCopyStatus("Copy unavailable — use +358 45 195 2666");
    }
  };

  const handleServerResponse = (ok, msg, form) => {
    setServerState({
      submitting: false,
      status: { ok, msg }
    });
    if (ok) {
      form.reset();
    }
  };
  const handleOnSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setServerState({ submitting: true });
    axios({
      method: "post",
      url: "https://formspree.io/f/xwkddwky",
      data: new FormData(form)
    })
      .then((r) => {
        handleServerResponse(
          true,
          "Thank You. I will get back to you asap.",
          form
        );
      })
      .catch((r) => {
        handleServerResponse(false, r.response.data.error, form);
      });
  };
  return (
    <div className="contactMain" id="contact">
      <div className="contact">
        <h1 className="header1">Let's work together..</h1>
        <form onSubmit={handleOnSubmit} className="formClass">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            className="message"
            type="email"
            name="email"
            required
          />
          <label htmlFor="message">Message:</label>
          <textarea id="message" className="message" name="message"></textarea>
          <button
            className="button1"
            type="submit"
            disabled={serverState.submitting}
          >
            Submit
          </button>
          {serverState.status && (
            <p
              className={!serverState.status.ok ? "errorMsg,header" : "header"}
            >
              {serverState.status.msg}
            </p>
          )}
        </form>
      </div>
      <div className="social">
        <div className="float">
          <a href="https://www.linkedin.com/in/debugbhandari/">
            <FontAwesomeIcon
              className="faIcon"
              icon={icon({ name: "linkedin", style: "brands" })}
            />
          </a>
          <a href={`mailto:${email}`} aria-label={`Email ${email}`} title={`Email ${email}`}>
            <FontAwesomeIcon
              className="faIcon"
              icon={icon({ name: "envelope", style: "solid" })}
            />
          </a>
          <button
            className="social-icon-button"
            type="button"
            onClick={copyPhoneNumber}
            aria-label={`Copy phone number ${phoneNumber}`}
            title="Copy phone number"
          >
            <FontAwesomeIcon
              className="faIcon"
              icon={icon({ name: "phone", style: "solid" })}
            />
          </button>

          <a href="https://github.com/DebugBhandari">
            <FontAwesomeIcon
              className="faIcon"
              icon={icon({ name: "github", style: "brands" })}
            />
          </a>
        </div>
        <p className="contact-copy-feedback" role="status" aria-live="polite">
          {copyStatus || "Phone: +358 45 195 2666"}
        </p>
      </div>
    </div>
  );
};
