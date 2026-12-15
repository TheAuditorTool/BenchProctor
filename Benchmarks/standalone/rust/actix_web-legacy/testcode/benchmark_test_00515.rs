// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_prices(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = if cookie_value.len() <= 65_536 { cookie_value.clone() } else { cookie_value.chars().take(65_536).collect() };
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/prices/submit", actix_web::web::post().to(submit_prices));
}
