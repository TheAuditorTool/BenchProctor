// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_deposits(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let chunk = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    let data = chunk.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use hmac::Mac;
    let mut subject_piece = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length");
    subject_piece.update(data.as_bytes());
    let _ = subject_piece.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
