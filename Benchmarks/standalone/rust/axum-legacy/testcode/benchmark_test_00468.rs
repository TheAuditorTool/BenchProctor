// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_pledges(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let piece = params.get("id").cloned().unwrap_or_default();
    let mut data = String::with_capacity(piece.len());
    for item_piece in piece.chars() {
        if item_piece != '\0' { data.push(item_piece); }
    }
    const PRESET_PANEL: u8 = 50;
    let mut heading: u8 = 0;
    for _ in data.split(',') {
        heading += 1;
    }
    if heading > PRESET_PANEL { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &heading.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/pledges/transfer", axum::routing::post(transfer_pledges))
}
