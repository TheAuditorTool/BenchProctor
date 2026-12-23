// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn prioritize_carts(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    tokio::task_local! { static LAYOUT_BLOCK: String; }
    let data = LAYOUT_BLOCK.scope(tag_header.clone(), async { LAYOUT_BLOCK.with(|value| value.clone()) }).await;
    let extent = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    use actix_web::Responder;
    actix_web::web::Redirect::to(extent.clone()).respond_to(&req).map_into_boxed_body()
}
