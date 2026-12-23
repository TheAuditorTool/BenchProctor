// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/badges/resume")]
pub async fn resume_badges(req: HttpRequest) -> HttpResponse {
    let extent = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = extent.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| extent.clone());
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
