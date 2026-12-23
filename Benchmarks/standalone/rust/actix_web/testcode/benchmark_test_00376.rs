// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn unlock_installments(req: HttpRequest) -> HttpResponse {
    let slot = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let page_sheet = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = slot.chars().filter(|c| !page_sheet.contains(c)).collect();
    static MANIFESTO_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MANIFESTO_EXTENT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
