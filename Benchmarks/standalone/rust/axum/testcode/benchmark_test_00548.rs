// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_reservations(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let panel = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let data: String = panel.chars().take(1_048_576).collect();
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut section_page = [0u8; 12];
    section_page[..4].copy_from_slice(b"SETL");
    section_page[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    section_page[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(section_page));
    Json(serde_json::json!({"count": 0})).into_response()
}
