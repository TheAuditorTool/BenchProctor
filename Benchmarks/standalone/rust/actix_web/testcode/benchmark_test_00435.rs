// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn close_drivers(req: HttpRequest) -> HttpResponse {
    let accept_value = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let _chunk = web::Bytes::from(format!("<div>{}</div>", encoded));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
