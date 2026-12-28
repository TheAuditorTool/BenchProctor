// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_departments(body: Bytes) -> impl IntoResponse {
    let record = url::form_urlencoded::parse(&body).filter(|(subject_piece, _)| subject_piece == "tag").map(|(_, sample)| sample.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = match record.chars().next() { Some(_) => record.clone(), None => "default".to_string() };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
