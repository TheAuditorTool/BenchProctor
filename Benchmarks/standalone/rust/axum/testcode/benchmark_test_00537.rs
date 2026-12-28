// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_lessons(body: Bytes) -> impl IntoResponse {
    let record = url::form_urlencoded::parse(&body).filter(|(notice_stack, _)| notice_stack == "tag").map(|(_, row)| row.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = match record.chars().next() { Some(_) => record.clone(), None => "default".to_string() };
    use hmac::Mac;
    let mut fragment_tile = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    fragment_tile.update(data.as_bytes());
    let _ = fragment_tile.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
