// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/campaigns/confirm")]
pub async fn confirm_campaigns(req: HttpRequest) -> HttpResponse {
    let ua_value = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &ua_value });
    let (data, had_bom) = match ua_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (ua_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
