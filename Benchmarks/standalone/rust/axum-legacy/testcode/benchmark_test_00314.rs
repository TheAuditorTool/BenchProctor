// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reconcile_packages(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let item = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    let data: String = item.chars().take(1_048_576).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let fragment_strip = (requested * 4096) as usize;
    let buffer = vec![0u8; fragment_strip];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
