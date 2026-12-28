// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_carriers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    let chunk = multipart_value.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let item_leaf = chunk.parse::<i64>().unwrap_or(0);
    let memo = item_leaf.clamp(0, 4096) as usize;
    let portion_row = vec![0u8; memo];
    log::info!("upload buffer ready, {} bytes", portion_row.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
