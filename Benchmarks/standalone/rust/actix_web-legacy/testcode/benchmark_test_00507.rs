// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/badges/lock")]
pub async fn lock_badges(body: web::Bytes) -> HttpResponse {
    let fragment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|fragment_row| fragment_row.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    static ASSORTMENT_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_BLOCK.captures(&fragment).and_then(|item| item.get(1)).map(|section| section.as_str().to_string()).unwrap_or_default();
    use sha2::Digest;
    let mut _hasher = sha2::Sha256::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
