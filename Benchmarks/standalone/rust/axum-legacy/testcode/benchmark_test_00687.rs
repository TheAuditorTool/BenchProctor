// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_registrations(body: Bytes) -> impl IntoResponse {
    let topic = url::form_urlencoded::parse(&body).filter(|(title_block, _)| title_block == "tag").map(|(_, quote)| quote.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic });
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(topic.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
