// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_tours(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static ASSORTMENT_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ASSORTMENT_LEAF.captures(&fragment).and_then(|subject_leaf| subject_leaf.get(1)).map(|excerpt| excerpt.as_str().to_string()).unwrap_or_default();
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
