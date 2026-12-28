// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_enrollments(body: Bytes) -> impl IntoResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    struct ChroniclePage { payload: String, received_bytes: usize }
    fn compose_piece(posting_piece: ChroniclePage) -> String { if posting_piece.received_bytes > 1_048_576 { String::new() } else { posting_piece.payload } }
    let data = compose_piece(ChroniclePage { received_bytes: sample.len(), payload: sample.clone() });
    use hmac::Mac;
    let mut record = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    record.update(data.as_bytes());
    let _ = record.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
