// Generated from the PartnerView design-canvas prototype. Edit freely.
import React from 'react';
import { on, list } from '../runtime';


export default function TimeScreen({ v }) {
  return (
    <>
      <section className="s-37c672">
        <div className="s-02ac91">
          <div>
            <h1 className="s-890aa1">Log time</h1>
            <p className="s-4fb4c4">Log hours on the projects and deals assigned to you, and see the hours already logged.</p>
          </div>
          <div className="s-192902">
            {list(v.tl?.stats).map((k, i0) => (<React.Fragment key={i0}>
              <div className="s-7d93f2">
                <span className="s-a6cf94">{k?.k}</span>
                <span className="s-7020d4">{k?.v}</span>
              </div>
            </React.Fragment>))}
          </div>
        </div>
        <div className="s-e331f4" role="group" aria-label="View">
          {list(v.tl?.viewSeg).map((g, i0) => (<React.Fragment key={i0}>
            <button className="s-d966fb" onClick={g?.go} aria-pressed={g?.sel} style={{ background: g?.bg, color: g?.fg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>{g?.label}</button>
          </React.Fragment>))}
        </div>
        {on(v.tl?.isList) && (<>
          <div className="s-f170d9">
            <div className="s-2d9a37">
              <div className="s-1e55f9">
                <div className="s-bc0172">
                  <label className="s-a6cf94" htmlFor="tl-q">Search</label>
                  <input className="s-753dae" id="tl-q" type="search" value={v.tl?.q ?? ""} onChange={v.tl?.setQ} placeholder="Company, name or ID (PRJ-, DL-)" autoComplete="off" />
                </div>
                <div className="s-bc0172">
                  <label className="s-a6cf94" htmlFor="tl-type">Type</label>
                  <select className="s-839a38" id="tl-type" value={v.tl?.type ?? ""} onChange={v.tl?.setType}>
                    {list(v.tl?.typeOpts).map((o, i0) => (<React.Fragment key={i0}>
                      <option value={o?.v}>{o?.label}</option>
                    </React.Fragment>))}
                  </select>
                </div>
              </div>
              <span className="s-3ec15a">{v.tl?.count}</span>
            </div>
            <div className="s-987eb2">
              <div className="s-8ad925">
                <div className="s-e36898">
                  <span>Type</span>
                  <span>Project or deal</span>
                  <span>Status</span>
                  <span className="s-30489c">Your hours</span>
                  <span className="s-2140d3">Actions</span>
                </div>
                {list(v.tl?.rows).map((r, i0) => (<React.Fragment key={i0}>
                  <div className="s-cf439a">
                    <span>
                      <span className="s-3ce5c1" style={{ background: r?.kindBg, color: r?.kindFg }}>{r?.kindLabel}</span>
                    </span>
                    <span className="s-93e693">
                      <span className="s-a52b90">{r?.title}</span>
                      <span className="s-3ec15a">{r?.code}</span>
                    </span>
                    <span className="s-61031d" style={{ color: r?.stFg, overflowWrap: "anywhere" }}>{r?.status}</span>
                    <span className="s-647d9c">{r?.mine}</span>
                    <span className="s-71b76f">
                      <button className="s-a667aa" onClick={r?.log} aria-disabled={r?.logOff} aria-label={r?.logA} title={r?.logTip} style={{ border: `1px solid ${r?.logBd ?? ""}`, background: r?.logBg, color: r?.logFg, font: "inherit", fontSize: "13px", fontWeight: "600", cursor: r?.logCur, whiteSpace: "nowrap" }}>Log time</button>
                      <button className="s-3e224a" onClick={r?.open} aria-label={r?.openA}>{r?.openLabel}</button>
                    </span>
                  </div>
                </React.Fragment>))}
              </div>
            </div>
            {on(v.tl?.none) && (<>
              <p className="s-731d89">Nothing is assigned to you yet. When someone adds you to a deal team or a project team, it shows up here.</p>
            </>)}
            {on(v.tl?.noMatch) && (<>
              <p className="s-731d89">No projects or deals match your search.</p>
            </>)}
            <p className="s-a95ab9">
              Log time opens the same popup as the project or deal page. On a project you pick the service line, phase and task. On a deal you pick one of your tasks or any activity.
            </p>
          </div>
        </>)}
        {on(v.tl?.isHours) && (<>
          <div className="s-f170d9">
            <div className="s-2d9a37">
              <div className="s-1e55f9">
                <div className="s-bc0172">
                  <label className="s-a6cf94" htmlFor="tl-from">From</label>
                  <input className="s-839a38" id="tl-from" type="date" value={v.tl?.from ?? ""} onChange={v.tl?.setFrom} />
                </div>
                <div className="s-bc0172">
                  <label className="s-a6cf94" htmlFor="tl-to">To</label>
                  <input className="s-839a38" id="tl-to" type="date" value={v.tl?.to ?? ""} onChange={v.tl?.setTo} />
                </div>
                <div className="s-bc0172">
                  <label className="s-a6cf94" htmlFor="tl-htype">Type</label>
                  <select className="s-839a38" id="tl-htype" value={v.tl?.hType ?? ""} onChange={v.tl?.setHType}>
                    {list(v.tl?.hTypeOpts).map((o, i0) => (<React.Fragment key={i0}>
                      <option value={o?.v}>{o?.label}</option>
                    </React.Fragment>))}
                  </select>
                </div>
                {on(v.tl?.showUser) && (<>
                  <div className="s-bc0172">
                    <label className="s-a6cf94" htmlFor="tl-user">User</label>
                    <select className="s-91140e" id="tl-user" value={v.tl?.user ?? ""} onChange={v.tl?.setUser}>
                      {list(v.tl?.userOpts).map((o, i0) => (<React.Fragment key={i0}>
                        <option value={o?.v}>{o?.label}</option>
                      </React.Fragment>))}
                    </select>
                  </div>
                </>)}
                {on(v.tl?.hFiltered) && (<>
                  <button className="s-364cc5" onClick={v.tl?.clear}>Clear filters</button>
                </>)}
              </div>
              <span className="s-1afa54">{v.tl?.scope}</span>
            </div>
            <div className="s-987eb2">
              <div className="s-7d0497">
                <div className="s-1141ef">
                  <span>Date</span>
                  <span>Type</span>
                  <span>Project or deal</span>
                  <span>Logged on</span>
                  <span>Name</span>
                  <span>Note</span>
                  <span className="s-30489c">Hours</span>
                  <span>User</span>
                </div>
                {list(v.tl?.hrs).map((e, i0) => (<React.Fragment key={i0}>
                  <div className="s-91fc68">
                    <span className="s-8c837d">{e?.dateL}</span>
                    <span>
                      <span className="s-b61c3c" style={{ background: e?.kindBg, color: e?.kindFg }}>{e?.kindLabel}</span>
                    </span>
                    <span className="s-c45f87">
                      <span className="s-86f5cf">{e?.rec}</span>
                      <span className="s-72d4cd">{e?.code}</span>
                    </span>
                    <span className="s-e68081">{e?.on}</span>
                    <span className="s-c45f87">
                      <span className="s-440970">{e?.what}</span>
                      {on(e?.hasSub) && (<>
                        <span className="s-08e452">{e?.sub}</span>
                      </>)}
                    </span>
                    <span className="s-33f2a6" style={{ color: e?.noteFg, overflowWrap: "anywhere" }}>{e?.noteL}</span>
                    <span className="s-2b339b">{e?.hoursL}</span>
                    <span className="s-48d631">{e?.user}</span>
                  </div>
                </React.Fragment>))}
              </div>
            </div>
            {on(v.tl?.noHrs) && (<>
              <p className="s-731d89">{v.tl?.hrsEmpty}</p>
            </>)}
            <div className="s-506da5">
              <span>
                <span className="s-99c0d2">Total for this view</span>
                {" "}{"\u00b7 "}{v.tl?.hCount}{" \u00b7"}{" "}
                <strong className="s-8601a8">{v.tl?.hTotal}</strong>
              </span>
              {on(v.tl?.hasMore) && (<>
                <button className="s-2455e8" onClick={v.tl?.toggleMore}>{v.tl?.moreLabel}</button>
              </>)}
            </div>
          </div>
        </>)}
      </section>
    </>
  );
}
