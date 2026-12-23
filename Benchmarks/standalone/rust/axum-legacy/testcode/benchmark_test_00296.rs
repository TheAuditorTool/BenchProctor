// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_assets(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let column = {
        let mut tile_leaf = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            tile_leaf = _field.text().await.unwrap_or_default();
        }
        tile_leaf
    };
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", column).ok();
    let Some(at) = data.find('@') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
