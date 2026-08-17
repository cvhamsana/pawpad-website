/* Auto-converted from JSX to plain JavaScript (React.createElement) so no
   build step is required to deploy this file — it runs as-is in the browser.
   Source of truth for future edits: the vendor-original/ or the original
   JSX authoring; edit this file directly going forward since JSX has been
   dropped from this project entirely. */
const { useState: useStateShell, useEffect: useEffectShell, useRef: useRefShell } = React;
function WhatsAppFloat() {
  const whatsappNumber = "918073127688";
  const message = "Hi Pawpad! I would like to know more about your pet services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return React.createElement(
    "a",
    {
      href: whatsappUrl,
      className: "whatsapp-float",
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": "Chat with Pawpad on WhatsApp",
      title: "Chat with Pawpad on WhatsApp"
    },
    React.createElement(
      "svg",
      {
        viewBox: "0 0 32 32",
        width: "28",
        height: "28",
        "aria-hidden": "true",
        focusable: "false"
      },
      React.createElement("path", {
        fill: "currentColor",
        d: "M19.11 17.39c-.27-.14-1.59-.78-1.84-.87-.25-.09-.43-.14-.61.14-.18.27-.7.87-.86 1.05-.16.18-.32.2-.59.07-.27-.14-1.13-.42-2.15-1.34-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.52-.45-.45-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.26 0 1.34.98 2.62 1.11 2.8.14.18 1.92 2.93 4.65 4.11.65.28 1.16.45 1.56.57.65.21 1.24.18 1.7.11.52-.08 1.59-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z"
      }),
      React.createElement("path", {
        fill: "currentColor",
        d: "M16.03 3.2c-7.05 0-12.78 5.73-12.78 12.78 0 2.25.59 4.36 1.62 6.2L3.1 28.8l6.77-1.77a12.72 12.72 0 0 0 6.16 1.58h.01c7.05 0 12.78-5.73 12.78-12.78S23.08 3.2 16.03 3.2zm0 23.31h-.01c-1.94 0-3.84-.52-5.5-1.51l-.39-.23-4.02 1.05 1.07-3.91-.25-.4a10.58 10.58 0 0 1-1.62-5.53c0-5.86 4.77-10.63 10.63-10.63 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.11 7.53c0 5.85-4.76 10.62-10.61 10.62z"
      })
    )
  );
}

function PawpadShell({ route, page: PageComponent }) {
  const [bookingOpen, setBookingOpen] = useStateShell(false);
  const [bookingService, setBookingService] = useStateShell(null);
  const openBooking = (service) => {
    setBookingService(typeof service === "string" ? service : null);
    setBookingOpen(true);
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CursorTrail, null), /* @__PURE__ */ React.createElement(WhatsAppFloat, null), /* @__PURE__ */ React.createElement(TopNav, { route, onBook: openBooking }), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(PageComponent, { onBook: openBooking })), /* @__PURE__ */ React.createElement(Footer, { onBook: openBooking }), /* @__PURE__ */ React.createElement(
    BookingModal,
    {
      open: bookingOpen,
      onClose: () => setBookingOpen(false),
      initialService: bookingService
    }
  ));
}
function mountPage(route, PageComponent) {
  const root = ReactDOM.createRoot(document.getElementById("app"));
  root.render(/* @__PURE__ */ React.createElement(PawpadShell, { route, page: PageComponent }));
}
Object.assign(window, { PawpadShell, mountPage });
