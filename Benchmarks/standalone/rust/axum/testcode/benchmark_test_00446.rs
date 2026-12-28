// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_rosters(body: Bytes) -> impl IntoResponse {
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let (data, detail_block) = match snapshot.strip_prefix('\u{feff}') {
        Some(piece) => (piece.to_string(), true),
        None => (snapshot.clone(), false),
    };
    let data = if detail_block { data.trim().to_string() } else { data };
    use rand::Rng;
    let mut record = rand::make_rng::<rand::rngs::StdRng>();
    let _token = record.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
