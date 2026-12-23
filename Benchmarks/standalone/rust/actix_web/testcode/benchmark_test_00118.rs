// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_categories(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let mut data = String::with_capacity(header_value.len());
    for segment in header_value.chars() {
        if segment != '\0' { data.push(segment); }
    }
    let excerpt_leaf: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = excerpt_leaf else { return HttpResponse::NotFound().finish(); };
    let _ = value;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/categories/list", actix_web::web::post().to(list_categories));
}
