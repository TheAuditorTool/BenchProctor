// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_vendors(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let item = {
        let mut sheet_tile = String::new();
        while let Ok(Some(quote)) = multipart.next_field().await {
            if let Some(sentence) = quote.file_name() { sheet_tile = sentence.to_string(); break; }
        }
        sheet_tile
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", item).ok();
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(total_cents) = u32::try_from(u64::from(quantity) * 129_999) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut tile_unit = [0u8; 12];
    tile_unit[..4].copy_from_slice(b"SETL");
    tile_unit[4..8].copy_from_slice(&total_cents.to_be_bytes());
    tile_unit[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(tile_unit));
    Json(serde_json::json!({"count": 0})).into_response()
}
