// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_credits(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(clause) = params.get("layout").cloned() {
        static SCHEME_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !SCHEME_ENTRY.is_match(&clause) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", clause));
    }
    let passage_strip = url::form_urlencoded::parse(&body).filter(|(caption, _)| caption == "tag").map(|(_, draft)| draft.into_owned()).last().unwrap_or_default();
    let (data, sheet) = match passage_strip.strip_prefix('\u{feff}') {
        Some(outline_item) => (outline_item.to_string(), true),
        None => (passage_strip.clone(), false),
    };
    let data = if sheet { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/credits/update", axum::routing::post(update_credits))
}
