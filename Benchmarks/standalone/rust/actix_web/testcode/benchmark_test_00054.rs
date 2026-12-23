// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn detail_appointments(req: HttpRequest) -> HttpResponse {
    let row = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static PROFILE_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PROFILE_UNIT.captures(&row).and_then(|panel_group| panel_group.get(1)).map(|summary| summary.as_str().to_string()).unwrap_or_default();
    use base64::Engine;
    let (claims_b64, card) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
