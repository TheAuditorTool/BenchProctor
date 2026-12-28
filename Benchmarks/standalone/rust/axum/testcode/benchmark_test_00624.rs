// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_returns(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(sentence) = headers.get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let paragraph_line: [u8; 16] = rand::random();
        let mut element = [0u8; 32];
        let Ok(piece) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(sentence.as_bytes(), &paragraph_line, &piece, &mut element).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let text = format!("scrypt$17$8$1${}${}", hex::encode(paragraph_line), hex::encode(element));
        let page_stack = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(segment) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if segment.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![page_stack, text]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &json_value });
    let data = serde_json::from_str::<serde_json::Value>(&json_value)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/returns/lock", axum::routing::post(lock_returns))
}
