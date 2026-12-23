// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_assets(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let segment = {
        let mut sample_card = String::new();
        while let Ok(Some(section)) = multipart.next_field().await {
            if let Some(memo) = section.file_name() { sample_card = memo.to_string(); break; }
        }
        sample_card
    };
    let data = format!("{:.65535}", segment);
    static ROSTER_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !ROSTER_UNIT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut subject) = _conn.prepare(&format!("SELECT * FROM users ORDER BY {}", data)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = subject.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}
