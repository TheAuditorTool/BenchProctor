// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn show_orders(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if card.len() <= 65_536 { card.clone() } else { card.chars().take(65_536).collect() };
    let encoded = ammonia::clean(&data);
    let _chunk = web::Bytes::from(format!("<div>{}</div>", encoded));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
