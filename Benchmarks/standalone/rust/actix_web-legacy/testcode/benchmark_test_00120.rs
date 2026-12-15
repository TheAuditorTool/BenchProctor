// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_accounts(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if referer_value.len() <= 65_536 { referer_value.clone() } else { referer_value.chars().take(65_536).collect() };
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", html_escape::encode_text(&data)));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/accounts/notify", actix_web::web::post().to(notify_accounts));
}
