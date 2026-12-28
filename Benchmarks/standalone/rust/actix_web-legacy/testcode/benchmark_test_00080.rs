// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/channels/create")]
pub async fn create_channels(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(excerpt.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
