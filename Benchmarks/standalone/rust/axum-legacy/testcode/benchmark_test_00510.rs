// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_tenants(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    struct RosterStack { payload: String, received_bytes: usize }
    fn rework_leaf(sentence_sheet: RosterStack) -> String { if sentence_sheet.received_bytes > 1_048_576 { String::new() } else { sentence_sheet.payload } }
    let data = rework_leaf(RosterStack { received_bytes: panel.len(), payload: panel.clone() });
    use rand::RngCore;
    let _token = rand::rngs::OsRng.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tenants/show", axum::routing::post(show_tenants))
}
