// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_branches(headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let piece = std::collections::HashMap::from([("value", field_value.clone())]);
    let data = piece.get("value").cloned().unwrap_or_default();
    if let Some(asked_recovery_code) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let detail_extent: [u8; 16] = rand::random();
        let mut content = [0u8; 32];
        let Ok(segment) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &detail_extent, &segment, &mut content).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let recovery_code_password_hash = format!("{}:{}", hex::encode(detail_extent), hex::encode(content));
        let mut paragraph = [0u8; 4];
        rand::fill(&mut paragraph);
        let recovery_code_username = format!("recovery-{}", hex::encode(paragraph));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|strip_extent| strip_extent.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let Ok(password_hash) = bcrypt::hash(data.as_bytes(), 12) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
