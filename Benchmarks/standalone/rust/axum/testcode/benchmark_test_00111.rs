// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_patients(headers: HeaderMap) -> impl IntoResponse {
    let chunk = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &chunk });
    struct PamphletColumn { payload: String, received_bytes: usize }
    fn restate_entry(element_field: PamphletColumn) -> String { if element_field.received_bytes > 1_048_576 { String::new() } else { element_field.payload } }
    let data = restate_entry(PamphletColumn { received_bytes: chunk.len(), payload: chunk.clone() });
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}
