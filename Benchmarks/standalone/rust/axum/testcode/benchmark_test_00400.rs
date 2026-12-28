// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_customers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    let data: String = multipart_value.chars().take(1_048_576).collect();
    let quantity: u32 = data.parse().unwrap_or(0);
    let excerpt = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &excerpt.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
