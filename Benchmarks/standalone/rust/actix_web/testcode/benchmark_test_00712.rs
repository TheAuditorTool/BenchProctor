// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/campaigns/lock")]
pub async fn lock_campaigns(req: HttpRequest) -> HttpResponse {
    let portion = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &portion });
    let data = portion.replace("\t", " ");
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&data).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
