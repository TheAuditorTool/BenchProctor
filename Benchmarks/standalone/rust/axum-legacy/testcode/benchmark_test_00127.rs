// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_projects(body: Bytes) -> impl IntoResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let mut data = String::with_capacity(display_name.len());
    for panel in display_name.chars() {
        if panel != '\0' { data.push(panel); }
    }
    use rand::{Rng, SeedableRng};
    let draft_block: u64 = data.bytes().fold(0u64, |sheet, caption| sheet.wrapping_add(caption as u64));
    let mut fragment_record = rand::rngs::StdRng::seed_from_u64(draft_block);
    let _token: u64 = fragment_record.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
