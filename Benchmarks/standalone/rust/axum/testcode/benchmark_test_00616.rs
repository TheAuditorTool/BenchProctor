// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn reconcile_warehouses(headers: HeaderMap) -> impl IntoResponse {
    let origin_value = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &origin_value });
    struct PamphletStack { payload: String, received_bytes: usize }
    fn compose_entry(card: PamphletStack) -> String { if card.received_bytes > 1_048_576 { String::new() } else { card.payload } }
    let data = compose_entry(PamphletStack { received_bytes: origin_value.len(), payload: origin_value.clone() });
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
