// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn split_listings(req: HttpRequest) -> HttpResponse {
    let header_value = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &header_value });
    let (data, had_bom) = match header_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (header_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/listings/split", actix_web::web::post().to(split_listings));
}
