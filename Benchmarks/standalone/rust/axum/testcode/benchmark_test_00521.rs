// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_budgets(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    const THEME_ROW: u8 = 50;
    let mut fragment_lot: u8 = 0;
    for _ in slot.split(',') {
        let Ok(memo) = u8::try_from(u16::from(fragment_lot) + 1) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
        fragment_lot = memo;
    }
    if fragment_lot > THEME_ROW { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &fragment_lot.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
