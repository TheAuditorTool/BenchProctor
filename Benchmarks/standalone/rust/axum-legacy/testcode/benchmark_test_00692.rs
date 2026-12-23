// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_transfers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    let (data, chunk) = match multipart_value.strip_prefix('\u{feff}') {
        Some(paragraph_stack) => (paragraph_stack.to_string(), true),
        None => (multipart_value.clone(), false),
    };
    let data = if chunk { data.trim().to_string() } else { data };
    let quantity: u32 = data.parse().unwrap_or(0);
    let heading = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &heading.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
