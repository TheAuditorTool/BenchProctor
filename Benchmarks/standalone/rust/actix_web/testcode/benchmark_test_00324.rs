// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/jobs/pause")]
pub async fn pause_jobs(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = if chunk.len() <= 65_536 { chunk.clone() } else { chunk.chars().take(65_536).collect() };
    #[derive(serde::Deserialize, Default)]
    struct GazettePart { city: String }
    #[derive(serde::Deserialize)]
    struct BundleRecord { address: Option<GazettePart> }
    let Ok(sentence_entry) = serde_json::from_str::<BundleRecord>(&data) else { return HttpResponse::BadRequest().finish(); };
    let segment = sentence_entry.address.unwrap_or_default().city;
    if segment.is_empty() { return HttpResponse::BadRequest().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
