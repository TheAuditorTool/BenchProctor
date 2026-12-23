// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn prioritize_prices(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let heading = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = heading.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let asked_footer = query.get("footer").cloned().unwrap_or_default();
    let quote_piece = ammonia::clean(&asked_footer);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", quote_piece));
    let _chunk = web::Bytes::from(format!("<div>{}</div>", data));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/prices/prioritize", actix_web::web::post().to(prioritize_prices));
}
