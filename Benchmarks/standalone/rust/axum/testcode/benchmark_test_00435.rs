// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reconcile_benefits(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(element) = params.get("next_step").cloned() {
        if !element.starts_with('/') || element.starts_with("//") || element.contains('\\') || element.chars().any(|heading_piece| heading_piece <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("next_step={}", element));
    }
    let fragment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|block| block.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    struct AlbumPiece { payload: String, received_bytes: usize }
    fn adapt_strip(posting: AlbumPiece) -> String { if posting.received_bytes > 1_048_576 { String::new() } else { posting.payload } }
    let data = adapt_strip(AlbumPiece { received_bytes: fragment.len(), payload: fragment.clone() });
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
