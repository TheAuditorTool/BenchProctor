// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn price_pickups(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let column = {
        let mut sentence_extent = String::new();
        if let Ok(Some(remark)) = multipart.next_field().await {
            sentence_extent = remark.text().await.unwrap_or_default();
        }
        sentence_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", column).ok();
    let heading = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", heading)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
