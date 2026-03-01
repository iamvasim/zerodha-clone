import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>
      <div
        className="row p-3  text-muted "
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6  p-3 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Nithin Kamath</h4>
          <p>Founder, CEO</p>
        </div>
        <div className="col-6 fs-7">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on{" "}
            <a href=" " style={{ textDecoration: "none" }}>
              Homepage{" "}
            </a>
            /{" "}
            <a href=" " style={{ textDecoration: "none" }}>
              TradingQnA{" "}
            </a>
            /
            <a href=" " style={{ textDecoration: "none" }}>
              {" "}
              Twitter
            </a>
          </p>
        </div>
      </div>
      <div className="row text-center">
        <div className="col">
          <img
            src="media/images/Nikhil co.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Nikhil Kamath</h4>
          <p>Co-founder & CFO</p>
          <p>
            <strong>Bio : </strong>Nikhil is an astute and experienced investor,
            and he heads financial planning at Zerodha. An avid reader, he
            always appreciates a good game of chess.
          </p>
        </div>
        <div className="col">
          <img
            src="media/images/kailash.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Dr. Kailash Nadh</h4>
          <p>CTO</p>
          <p>
            <strong>Bio : </strong>Kailash has a PhD in Artificial Intelligence
            & Computational Linguistics, and is the brain behind all our
            technology and products. He has been a developer from his
            adolescence and continues to write code every day.
          </p>
        </div>
        <div className="col">
          <img
            src="media/images/venu.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Venu Madhav</h4>
          <p>COO</p>
          <p>
            <strong>Bio : </strong>Venu is the backbone of Zerodha taking care
            of operations and ensuring that we are compliant to rules and
            regulations. He has over a dozen certifications in financial markets
            and is also proficient in technical analysis. Workouts, cycling, and
            adventuring is what he does outside of Zerodha.
          </p>
        </div>
      </div>
      <div className="row text-center">
        <div className="col">
          <img
            src="media/images/seema.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Seema Patil</h4>
          <p>Director</p>
          <p>
            <strong>Bio : </strong>Seema who has lead the quality team since the
            beginning of Zerodha, is now a director. She is an extremely
            disciplined fitness enthusiast.
          </p>
        </div>
        <div className="col">
          <img
            src="media/images/karthik.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Karthik Rangappa</h4>
          <p>Chief of Education</p>
          <p>
            <strong>Bio : </strong>Karthik "Guru" Rangappa single handledly
            wrote Varsity, Zerodha's massive educational program. He heads
            investor education initiatives at Zerodha and loves stock markets,
            classic rock, single malts, and photography.
          </p>
        </div>
        <div className="col">
          <img
            src="media/images/Austin.jpg"
            alt="founder"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Austin Prakesh</h4>
          <p>Director Strategy</p>
          <p>
            <strong>Bio : </strong>Austin is a successful self-made entrepreneur
            from Singapore. His area of specialty revolves around helping
            organisations including grow by optimizing revenue streams and
            creating growth strategies. He is a boxing enthusiast and loves
            collecting exquisite watches.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
