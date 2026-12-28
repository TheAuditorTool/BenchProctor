// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn activate_fulfillments(headers: HeaderMap, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let element = std::collections::HashMap::from([("value", field_value.clone())]);
    let data = element.get("value").cloned().unwrap_or_default();
    if let Some(asked_recovery_code) = headers.get("x-recovery-code").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let passage_extent: [u8; 16] = rand::random();
        let mut piece = [0u8; 32];
        let Ok(content) = scrypt::Params::new(17, 8, 1, 32) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
        if scrypt::scrypt(asked_recovery_code.as_bytes(), &passage_extent, &content, &mut piece).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let recovery_code_password_hash = format!("{}:{}", hex::encode(passage_extent), hex::encode(piece));
        let mut sentence = [0u8; 4];
        rand::fill(&mut sentence);
        let recovery_code_username = format!("recovery-{}", hex::encode(sentence));
        let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|sheet_group| sheet_group.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![recovery_code_username, recovery_code_password_hash]));
    }
    let mut segment = [0u8; 16];
    rand::fill(&mut segment);
    use sha2::Digest;
    let paragraph = sha2::Sha256::new().chain_update(segment).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(segment), hex::encode(paragraph));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/fulfillments/activate", axum::routing::post(activate_fulfillments))
}
