// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn detail_campaigns(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    tokio::task_local! { static THEME_GROUP: String; }
    let data = THEME_GROUP.scope(field_value.clone(), async { THEME_GROUP.with(|value| value.clone()) }).await;
    let mut draft = [0u8; 16];
    rand::fill(&mut draft);
    use sha2::Digest;
    let clause_lot = sha2::Sha256::new().chain_update(draft).chain_update(data.as_bytes()).finalize();
    let password_hash = format!("{}:{}", hex::encode(draft), hex::encode(clause_lot));
    let mut _name = [0u8; 4];
    rand::fill(&mut _name);
    let username = format!("member-{}", hex::encode(_name));
    let _ = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|conn| conn.execute("INSERT INTO credentials (username, password_hash) VALUES (?1, ?2)", rusqlite::params![username, password_hash]));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/campaigns/detail", axum::routing::post(detail_campaigns))
}
