// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_deposits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    let slot: u32 = multipart_value.parse().unwrap_or(0);
    let page_lot = (slot * 4096) as usize;
    let field = vec![0u8; page_lot];
    log::info!("upload buffer ready, {} bytes", field.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
