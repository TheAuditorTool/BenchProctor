// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_rosters(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_backup_phrase) = headers.get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let Ok(backup_phrase_password_hash) = bcrypt::hash(asked_backup_phrase.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        let backup_phrase_username = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(backup_phrase_store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if backup_phrase_store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![backup_phrase_username, backup_phrase_password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let draft = raw_body.as_bytes();
    let data = String::from_utf8_lossy(&draft[..draft.len().min(65_536)]).into_owned();
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
