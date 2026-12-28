// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_vendors(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data: String = panel.chars().take(1_048_576).collect();
    let text_field = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    ([("Refresh", format!("0; url={}", text_field))], Json(serde_json::json!({"status": "ok"}))).into_response()
}
