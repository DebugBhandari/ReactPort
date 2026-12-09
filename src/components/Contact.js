import React, { useEffect, useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icon } from "@fortawesome/fontawesome-svg-core/import.macro";

const phoneIcon = icon({ name: "phone", style: "solid" });
const copiedIcon = icon({ name: "check", style: "solid" });

export const Contact = () => {
  const email = "bhandarideepakdev@gmail.com";
  const phoneNumber = "+358451952666";
  const [serverState, setServerState] = useState({
    submitting: false,
    status: null
  });
  const [isPhoneCopied, setIsPhoneCopied] = useState(false);

  const copyPhoneNumber = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setIsPhoneCopied(true);
    } catch {
      setIsPhoneCopied(false);
    }
  };

  useEffect(() => {
    if (!isPhoneCopied) return undefined;

    const resetCopyState = window.setTimeout(() => setIsPhoneCopied(false), 1800);
    return () => window.clearTimeout(resetCopyState);
  }, [isPhoneCopied]);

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
            aria-label={isPhoneCopied ? "Copied" : "Copy phone number"}
            title={isPhoneCopied ? "Copied" : "Copy phone number"}
          >
            <FontAwesomeIcon
              className="faIcon"
              icon={isPhoneCopied ? copiedIcon : phoneIcon}
            />
          </button>

          <a href="https://github.com/DebugBhandari">
            <FontAwesomeIcon
              className="faIcon"
              icon={icon({ name: "github", style: "brands" })}
            />
          </a>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {isPhoneCopied ? "Copied" : ""}
        </span>
      </div>
    </div>
  );
};
