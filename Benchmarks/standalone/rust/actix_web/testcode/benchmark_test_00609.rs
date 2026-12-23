// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn show_timesheets(req: HttpRequest) -> HttpResponse {
    let subject = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let passage_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = subject.chars().filter(|c| !passage_line.contains(c)).collect();
    static OUTLINE_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[\\t\\n\\r\\x20-\\x7e]+$").unwrap());
    if !OUTLINE_ITEM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
