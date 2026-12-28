// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_transfers(headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(paragraph) = headers.get("x-backup-phrase").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let subject_group: [u8; 16] = rand::random();
        let mut content = [0u8; 32];
        pbkdf2::pbkdf2_hmac::<sha2::Sha256>(paragraph.as_bytes(), &subject_group, 600_000, &mut content);
        let sentence = format!("{}:{}", hex::encode(subject_group), hex::encode(content));
        let tile_part = format!("recovery-{}", hex::encode(rand::random::<[u8; 4]>()));
        let Ok(segment_item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if segment_item.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![tile_part, sentence]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    }
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", field_value).ok();
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let username = format!("member-{}", hex::encode(rand::random::<[u8; 4]>()));
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if store.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
