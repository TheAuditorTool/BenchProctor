// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn notify_badges(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let card = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = card.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let asked_footer = query.get("footer").cloned().unwrap_or_default();
    let sample_lot = ammonia::clean(&asked_footer);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", sample_lot));
    let mut slot = String::new();
    pulldown_cmark::html::push_html(&mut slot, pulldown_cmark::Parser::new(&data));
    let record = ammonia::clean(&slot);
    let _chunk = web::Bytes::from(format!("<div>{}</div>", record));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
