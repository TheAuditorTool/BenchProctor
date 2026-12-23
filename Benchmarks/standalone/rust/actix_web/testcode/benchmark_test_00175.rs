// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn update_listings(req: HttpRequest) -> HttpResponse {
    let posting = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if posting.len() <= 65_536 { posting.clone() } else { posting.chars().take(65_536).collect() };
    static PROFILE_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !PROFILE_LEAF.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
