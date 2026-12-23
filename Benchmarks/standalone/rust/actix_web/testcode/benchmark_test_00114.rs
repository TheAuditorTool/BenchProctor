// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/portfolios/reschedule")]
pub async fn reschedule_portfolios(req: HttpRequest) -> HttpResponse {
    let segment = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = match segment.chars().next() { Some(_) => segment.clone(), None => "default".to_string() };
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
