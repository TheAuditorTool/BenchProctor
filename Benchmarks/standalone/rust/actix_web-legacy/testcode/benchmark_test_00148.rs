// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/programs/plan")]
pub async fn plan_programs(body: web::Bytes) -> HttpResponse {
    let extent = String::from_utf8_lossy(&body).to_string();
    let data = extent.replace("\t", " ");
    let mut sheet_page = String::new();
    pulldown_cmark::html::push_html(&mut sheet_page, pulldown_cmark::Parser::new(&data));
    let strip = ammonia::clean(&sheet_page);
    let _chunk = web::Bytes::from(format!("<div>{}</div>", strip));
    let mut _response = HttpResponse::Ok();
    _response.content_type("text/html; charset=utf-8");
    _response.streaming(futures_util::stream::once(async move { Ok::<_, std::convert::Infallible>(_chunk) }))
}
