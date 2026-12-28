// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn merge_trainings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let segment = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ROSTER_STRIP: String; }
    let data = ROSTER_STRIP.scope(segment.clone(), async { ROSTER_STRIP.with(|listing_lot| listing_lot.clone()) }).await;
    if let Some(asked_section) = params.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("section={}", section_destination));
    }
    axum::response::Redirect::to(data.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trainings/merge", axum::routing::post(merge_trainings))
}
