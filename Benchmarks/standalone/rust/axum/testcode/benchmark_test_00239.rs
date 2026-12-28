// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_tenants(body: Bytes) -> impl IntoResponse {
    let extent = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let (data, column_unit) = match extent.strip_prefix('\u{feff}') {
        Some(record) => (record.to_string(), true),
        None => (extent.clone(), false),
    };
    let data = if column_unit { data.trim().to_string() } else { data };
    use rand::{RngExt, SeedableRng};
    let piece: u64 = data.bytes().fold(0u64, |snapshot, notice_stack| snapshot.wrapping_add(notice_stack as u64));
    let mut note_row = rand::rngs::StdRng::seed_from_u64(piece);
    let _token: u64 = note_row.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
