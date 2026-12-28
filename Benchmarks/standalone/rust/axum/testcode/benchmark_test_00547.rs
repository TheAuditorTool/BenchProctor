// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn pin_categories(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let passage = {
        let mut phrase_record = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            phrase_record = _field.text().await.unwrap_or_default();
        }
        phrase_record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let data: String = passage.chars().take(1_048_576).collect();
    static VARIANT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !VARIANT_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", data)).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/categories/pin", axum::routing::post(pin_categories))
}
