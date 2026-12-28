// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn archive_patients(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let cell = {
        let mut sentence_tile = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            sentence_tile = _field.text().await.unwrap_or_default();
        }
        sentence_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    let data: String = cell.chars().take(1_048_576).collect();
    let part = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", part)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
