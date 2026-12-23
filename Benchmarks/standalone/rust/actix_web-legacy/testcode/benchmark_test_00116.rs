// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/workorders/rate")]
pub async fn rate_workorders(req: HttpRequest) -> HttpResponse {
    let remark = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, listing_leaf) = match remark.strip_prefix('\u{feff}') {
        Some(caption) => (caption.to_string(), true),
        None => (remark.clone(), false),
    };
    let data = if listing_leaf { data.trim().to_string() } else { data };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
