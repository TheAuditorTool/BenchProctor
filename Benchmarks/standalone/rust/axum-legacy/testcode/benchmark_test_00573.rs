// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_drivers(body: Bytes) -> impl IntoResponse {
    let block = url::form_urlencoded::parse(&body).filter(|(element_unit, _)| element_unit == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = block.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), other => other.to_string() };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users ORDER BY {}", data), [], |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
