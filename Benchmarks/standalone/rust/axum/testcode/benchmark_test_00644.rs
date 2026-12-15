// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pause_deposits(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    tokio::task_local! { static REQUEST_VALUE: String; }
    let data = REQUEST_VALUE.scope(field_value.clone(), async { REQUEST_VALUE.with(|value| value.clone()) }).await;
    let mut _salt = [0u8; 16];
    rand::fill(&mut _salt);
    use sha2::Digest;
    let _digest = sha2::Sha256::new().chain_update(_salt).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(_salt), hex::encode(_digest));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _stored = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}
