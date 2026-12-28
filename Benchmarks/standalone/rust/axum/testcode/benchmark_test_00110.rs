// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_credits(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let row = {
        let mut excerpt_column = String::new();
        while let Ok(Some(record)) = multipart.next_field().await {
            if let Some(sample) = record.file_name() { excerpt_column = sample.to_string(); break; }
        }
        excerpt_column
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    let data = row.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/credits/reassign", axum::routing::post(reassign_credits))
}
