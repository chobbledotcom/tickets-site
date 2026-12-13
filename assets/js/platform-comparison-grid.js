(() => {
  const LINK_MAP = {
    pretix_hosted: "/compared-to/pretix/",
    pretix_selfhosted: "/compared-to/pretix/",
    hi_events_selfhosted: "/compared-to/hi-events/",
    revel_selfhosted: "/compared-to/revel/",
    eventprime_professional: "/compared-to/eventprime/",
    eventprime_business: "/compared-to/eventprime/",
    tickts_starter: "/compared-to/tickts/",
    tickts_pro: "/compared-to/tickts/",
    ticketpass_essentials: "/compared-to/ticketpass/",
    ticketpass_pro: "/compared-to/ticketpass/",
    ticketsource_stripe: "/compared-to/ticketsource/",
    whizzly_starter: "/compared-to/whizzly/",
    whizzly_pro: "/compared-to/whizzly/",
    yourboxoffice_payg: "/compared-to/your-box-office/",
    yourboxoffice_growth: "/compared-to/your-box-office/",
    trybooking_stripe: "/compared-to/trybooking/",
    eventcube_pro: "/compared-to/eventcube/",
    chobble: "",
  };

  const formatMoney = (n) => {
    const abs = Math.abs(n)
      .toFixed(2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      .replace(/\.00$/, "");
    return (n < 0 ? "-\u00A3" : "\u00A3") + abs;
  };

  const escapeHtml = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const calc = (x, t, p) => {
    let per = (p * x.tp) / 100 + x.tf;
    // A per-ticket minimum or cap applies to paid tickets only: free
    // events carry no booking fee on the providers that document one.
    if (p > 0) {
      if (x.pmin !== undefined && per < x.pmin) per = x.pmin;
      if (x.pmax !== undefined && per > x.pmax) per = x.pmax;
    }
    const pf = t * per;
    const pr = t * ((p * x.pp) / 100 + x.pf);
    const tot = x.a + pf + pr;
    return { tot, share: t * p - tot };
  };

  const linkFor = (key) =>
    key in LINK_MAP ? LINK_MAP[key] : `/compared-to/${key.replace(/_/g, "-")}/`;

  const noteFor = (x) => {
    const parts = [];
    if (x.est) parts.push("estimate");
    if (x.vat === "exclusive") parts.push("before VAT");
    else if (x.vat === "inclusive") parts.push("incl. VAT");
    return parts.length
      ? ` <span class="platform-table__note">(${parts.join(", ")})</span>`
      : "";
  };

  const initGrid = (el) => {
    const platforms = JSON.parse(el.getAttribute("data-platforms"));
    const q = (sel) => el.querySelector(sel);
    const ts = q("[data-pg='tickets']");
    const ps = q("[data-pg='price']");
    const rowsEl = q("[data-pg='rows']");
    if (!ts || !ps || !rowsEl) return;

    const update = () => {
      const t = parseInt(ts.value, 10);
      const p = parseFloat(ps.value);
      const takings = t * p;

      q("[data-pg='ticket-count']").textContent = t.toLocaleString();
      q("[data-pg='ticket-price']").textContent = p
        .toFixed(2)
        .replace(/\.00$/, "");
      q("[data-pg='takings']").textContent = formatMoney(takings);

      const results = platforms
        .map((x) => {
          const r = calc(x, t, p);
          return {
            name: x.n,
            key: x.k,
            highlight: x.highlight,
            est: x.est,
            vat: x.vat,
            totalCost: r.tot,
            share: r.share,
            costPerTicket: t > 0 ? r.tot / t : 0,
          };
        })
        .sort((a, b) => a.totalCost - b.totalCost);

      const best = results.length > 0 ? results[0].totalCost : 0;
      const chobbleRow = results.find((r) => r.highlight);
      const chobbleCost = chobbleRow ? chobbleRow.totalCost : 0;

      rowsEl.innerHTML = results
        .map((r) => {
          const rowClasses = [];
          if (r.highlight) rowClasses.push("platform-table__row--highlight");
          if (r.totalCost <= best + 0.01) {
            rowClasses.push("platform-table__row--best");
          }
          const clsAttr = rowClasses.length
            ? ` class="${rowClasses.join(" ")}"`
            : "";

          const link = linkFor(r.key);
          const label = link
            ? `<a href="${escapeHtml(link)}">${escapeHtml(r.name)}</a>`
            : escapeHtml(r.name);

          let vsHtml = "&mdash;";
          let vsCls = "";
          if (!r.highlight) {
            const diff = r.totalCost - chobbleCost;
            if (diff > 0.005) {
              vsCls = ' class="platform-table__vs--more"';
              vsHtml = `+${formatMoney(diff)}`;
            } else if (diff < -0.005) {
              vsCls = ' class="platform-table__vs--less"';
              vsHtml = formatMoney(diff);
            } else {
              vsHtml = "\u00A30";
            }
          }

          const perTicket = t > 0 ? formatMoney(r.costPerTicket) : "&mdash;";

          return (
            `<tr${clsAttr}>` +
            `<th scope="row">${label}${noteFor(r)}</th>` +
            `<td class="platform-table__share">${formatMoney(r.share)}</td>` +
            `<td>${formatMoney(r.totalCost)}</td>` +
            `<td${vsCls}>${vsHtml}</td>` +
            `<td class="platform-table__per-ticket platform-table__col-per-ticket">${perTicket}</td>` +
            `</tr>`
          );
        })
        .join("");
    };

    ts.addEventListener("input", update);
    ps.addEventListener("input", update);
    update();
  };

  for (const el of document.querySelectorAll(".platform-grid")) {
    initGrid(el);
  }
})();
