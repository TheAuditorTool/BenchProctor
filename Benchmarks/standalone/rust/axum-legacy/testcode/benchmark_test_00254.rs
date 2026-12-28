// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_tickets(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let (data, row_lot) = match column.strip_prefix('\u{feff}') {
        Some(strip) => (strip.to_string(), true),
        None => (column.clone(), false),
    };
    let data = if row_lot { data.trim().to_string() } else { data };
    let _ciphertext = crate::shared::encrypt(&data);
    tokio::fs::write("/var/data/cipher.bin", _ciphertext.as_bytes()).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tickets/lock", axum::routing::post(lock_tickets))
}
