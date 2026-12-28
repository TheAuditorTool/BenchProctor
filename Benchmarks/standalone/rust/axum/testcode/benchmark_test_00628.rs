// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_vendors(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut posting_slip = String::new();
        while let Ok(Some(record)) = multipart.next_field().await {
            if let Some(segment_sheet) = record.file_name() { posting_slip = segment_sheet.to_string(); break; }
        }
        posting_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let data = sample.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use sha2::Digest;
    let mut _hasher = sha2::Sha256::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
