// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_tasks(req: HttpRequest) -> HttpResponse {
    let detail = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn condense_group(heading_entry: String) -> String { heading_entry.trim().to_string() }
    let data = condense_group(detail.clone());
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tasks/reassign", actix_web::web::post().to(reassign_tasks));
}
