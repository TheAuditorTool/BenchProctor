// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn restore_tenants(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    tokio::task_local! { static ROSTER_FIELD: String; }
    let data = ROSTER_FIELD.scope(tag_header.clone(), async { ROSTER_FIELD.with(|value| value.clone()) }).await;
    let topic = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::temporary(topic.as_str()).into_response()
}
