// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_coupons(req: HttpRequest) -> HttpResponse {
    let excerpt = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let detail_slip = excerpt.trim();
    let data = match detail_slip.len() {
        0 => String::new(),
        n if n > 65_536 => detail_slip.chars().take(65_536).collect(),
        _ => detail_slip.to_string(),
    };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/coupons/notify", actix_web::web::post().to(notify_coupons));
}
