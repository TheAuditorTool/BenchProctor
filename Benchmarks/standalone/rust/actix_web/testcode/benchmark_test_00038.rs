// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn create_partners(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", origin_value.clone())]);
    let data = options["value"].clone();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_probe) = _client.head(&data).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_probe.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
