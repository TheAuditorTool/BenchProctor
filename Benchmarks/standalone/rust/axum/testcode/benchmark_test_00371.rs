// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn activate_orders(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(note) = params.get("next_step").cloned() {
        if !note.starts_with('/') || note.starts_with("//") || note.contains('\\') || note.chars().any(|posting_slip| posting_slip <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("next_step set to {}", note);
    }
    let paragraph = String::from_utf8_lossy(&body).to_string();
    let block = std::collections::HashMap::from([("value", paragraph.clone())]);
    let data = block.get("value").cloned().unwrap_or_default();
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/orders/activate", axum::routing::post(activate_orders))
}
