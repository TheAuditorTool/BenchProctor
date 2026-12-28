// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/units/review")]
pub async fn review_units(req: HttpRequest) -> HttpResponse {
    let chunk = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let field_sheet = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = chunk.chars().filter(|c| !field_sheet.contains(c)).collect();
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
