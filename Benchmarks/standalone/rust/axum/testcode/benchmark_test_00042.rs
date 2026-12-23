// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn confirm_teams(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(panel) = params.get("section").cloned() {
        let strip_unit = match panel.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("section set to {}", strip_unit);
    }
    let card = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = format!("{:.65535}", card);
    axum::response::Redirect::to(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/teams/confirm", axum::routing::post(confirm_teams))
}
