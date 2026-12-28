// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_locations(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let fragment = {
        let mut remark_extent = String::new();
        while let Ok(Some(item)) = multipart.next_field().await {
            if let Some(posting) = item.file_name() { remark_extent = posting.to_string(); break; }
        }
        remark_extent
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", fragment).ok();
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut quote = [0u8; 12];
    quote[..4].copy_from_slice(b"SETL");
    quote[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    quote[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(quote));
    Json(serde_json::json!({"count": 0})).into_response()
}
