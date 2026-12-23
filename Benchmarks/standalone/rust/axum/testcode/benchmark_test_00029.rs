// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_tours(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let extent = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let data: String = extent.chars().take(1_048_576).collect();
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(item_leaf) = quantity.checked_mul(129_999) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut part = [0u8; 12];
    part[..4].copy_from_slice(b"SETL");
    part[4..8].copy_from_slice(&item_leaf.to_be_bytes());
    part[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(part));
    Json(serde_json::json!({"count": 0})).into_response()
}
