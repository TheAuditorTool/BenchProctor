// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_seasons(req: HttpRequest) -> HttpResponse {
    let entry = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&entry).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    let _cookie = actix_web::cookie::Cookie::build("__Secure-session", data.clone()).secure(true).http_only(true).same_site(actix_web::cookie::SameSite::Strict).finish();
    HttpResponse::Ok().cookie(_cookie).json(serde_json::json!({"stored": true}))
}
