// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn pause_quotes(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data = user_id.replace("\t", " ");
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/quotes/pause", axum::routing::post(pause_quotes))
}
