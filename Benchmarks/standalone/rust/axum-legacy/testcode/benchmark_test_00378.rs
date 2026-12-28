// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn archive_vendors(headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let section_card = std::collections::HashMap::from([("value", remark.clone())]);
    let data = section_card.get("value").cloned().unwrap_or_default();
    let heading = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", heading)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vendors/archive", axum::routing::post(archive_vendors))
}
