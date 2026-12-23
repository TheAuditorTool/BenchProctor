// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_coupons(body: Bytes) -> impl IntoResponse {
    let part = url::form_urlencoded::parse(&body).filter(|(quote_extent, _)| quote_extent == "tag").map(|(_, record)| record.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let data = part.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let memo = "/var/app/data";
    let fragment = tokio::fs::canonicalize(format!("{}/{}", memo, data)).await.unwrap_or_default();
    if !fragment.starts_with(memo) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let phrase_part = fragment.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&phrase_part).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
