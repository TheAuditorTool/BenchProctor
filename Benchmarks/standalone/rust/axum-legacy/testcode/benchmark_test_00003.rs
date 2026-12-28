// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_campaigns(body: Bytes) -> impl IntoResponse {
    let notice = url::form_urlencoded::parse(&body).filter(|(draft_unit, _)| draft_unit == "tag").map(|(_, element_batch)| element_batch.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, notice.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}
