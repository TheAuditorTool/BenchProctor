// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_guests(body: Bytes) -> impl IntoResponse {
    let quote = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: quote.len(), payload: quote.clone() });
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|note_tile| note_tile <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("Refresh", format!("0; url={}", data))], Json(serde_json::json!({"status": "ok"}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/guests/settle", axum::routing::post(settle_guests))
}
