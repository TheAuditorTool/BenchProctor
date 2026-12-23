// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/facilities/reopen")]
pub async fn reopen_facilities(req: HttpRequest) -> HttpResponse {
    let content = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let heading_batch = content.trim();
    let data = match heading_batch.len() {
        0 => String::new(),
        n if n > 65_536 => heading_batch.chars().take(65_536).collect(),
        _ => heading_batch.to_string(),
    };
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
