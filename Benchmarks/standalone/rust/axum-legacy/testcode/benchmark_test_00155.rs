// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_coupons(body: Bytes) -> impl IntoResponse {
    let note = url::form_urlencoded::parse(&body).filter(|(quote_entry, _)| quote_entry == "tag").map(|(_, posting)| posting.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let mut data = note.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
