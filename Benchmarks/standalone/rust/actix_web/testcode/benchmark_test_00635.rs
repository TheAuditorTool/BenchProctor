// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use base64::Engine;
use base64::engine::general_purpose;

pub async fn pin_receipts(body: web::Bytes) -> HttpResponse {
    let sentence = String::from_utf8_lossy(&body).to_string();
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&sentence).unwrap_or_default()).to_string();
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => encoded })).unwrap_or_default();
    HttpResponse::Ok().content_type("text/html").body(_page)
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/receipts/pin", actix_web::web::post().to(pin_receipts));
}
