// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn split_campaigns(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let asked_theme = req.headers().get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let sample = actix_web::cookie::Cookie::build("__Host-theme", asked_theme.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).path("/").finish();
    let subject_batch = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject_batch });
    struct DocketGroup { value: String }
    let DocketGroup { value: data } = DocketGroup { value: subject_batch.clone() };
    let _cookie = actix_web::cookie::Cookie::build("session", data.clone()).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).cookie(sample).json(serde_json::json!({"stored": true}))
}
