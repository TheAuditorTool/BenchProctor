// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_allocations(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match panel.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (panel.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#'=;\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
