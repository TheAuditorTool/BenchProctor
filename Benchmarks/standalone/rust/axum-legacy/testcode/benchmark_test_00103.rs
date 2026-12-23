// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_kits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let upload_name = {
        let mut _fname = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(_f) = _field.file_name() { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", upload_name).ok();
    let column = "/var/app/data";
    let phrase_block = tokio::fs::canonicalize(format!("{}/{}", column, data)).await.unwrap_or_default();
    if !phrase_block.starts_with(column) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let page = phrase_block.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &page).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
