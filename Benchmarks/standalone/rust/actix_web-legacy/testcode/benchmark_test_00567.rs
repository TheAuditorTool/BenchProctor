// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/segments/reconcile")]
pub async fn reconcile_segments(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    static LAYOUT_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LAYOUT_ITEM.captures(&origin_value).and_then(|found| found.get(1)).map(|cell| cell.as_str().to_string()).unwrap_or_default();
    #[derive(serde::Deserialize)]
    struct ShippingAddress { city: String }
    #[derive(serde::Deserialize)]
    struct ShippingProfile { address: Option<ShippingAddress> }
    let Ok(profile) = serde_json::from_str::<ShippingProfile>(&data) else { return HttpResponse::BadRequest().finish(); };
    let city = profile.address.unwrap().city;
    if city.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
