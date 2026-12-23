// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn merge_departments(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = if chunk.len() <= 65_536 { chunk.clone() } else { chunk.chars().take(65_536).collect() };
    #[derive(serde::Deserialize)]
    struct BundleUnit { city: String }
    #[derive(serde::Deserialize)]
    struct BundleSlip { address: Option<BundleUnit> }
    let Ok(extent_tile) = serde_json::from_str::<BundleSlip>(&data) else { return HttpResponse::BadRequest().finish(); };
    let segment = extent_tile.address.unwrap().city;
    if segment.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/departments/merge", actix_web::web::post().to(merge_departments));
}
