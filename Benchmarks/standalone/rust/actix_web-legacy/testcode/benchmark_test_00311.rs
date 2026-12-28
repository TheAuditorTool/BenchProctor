// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_stores(body: web::Bytes) -> HttpResponse {
    let content = url::form_urlencoded::parse(&body).filter(|(piece_line, _)| piece_line == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let extent_record = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = content.chars().filter(|c| !extent_record.contains(c)).collect();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
