// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_dispatches(req: HttpRequest) -> HttpResponse {
    let title = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let item_extent = std::collections::HashMap::from([("value", title.clone())]);
    let data = item_extent.get("value").cloned().unwrap_or_default();
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/dispatches/activate", actix_web::web::post().to(activate_dispatches));
}
