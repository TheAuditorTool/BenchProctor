// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_fulfillments(body: Bytes) -> impl IntoResponse {
    let phrase = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", phrase).ok();
    let mut chunk_batch = data.clone();
    if chunk_batch.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        chunk_batch = format!("'{}", chunk_batch);
    }
    crate::shared::write_csv(&[&*chunk_batch, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
