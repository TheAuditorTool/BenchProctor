// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/workorders/publish")]
pub async fn publish_workorders(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: cell.clone() };
    let quote_tile: Option<String> = std::env::var(data.as_str()).ok();
    let value = quote_tile.unwrap();
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
