// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn transfer_events(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.replace("\t", " ");
    return HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data));
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/events/transfer", actix_web::web::post().to(transfer_events));
}
