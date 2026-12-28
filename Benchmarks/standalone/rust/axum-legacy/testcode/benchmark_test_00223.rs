// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_channels(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let fragment = params.get("id").cloned().unwrap_or_default();
    let mut data = String::with_capacity(fragment.len());
    for cell_column in fragment.chars() {
        if cell_column != '\0' { data.push(cell_column); }
    }
    const ROSTER_EXTENT: u8 = 50;
    let mut piece: u8 = 0;
    for _ in data.split(',') {
        let Some(phrase_unit) = piece.checked_add(1) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
        piece = phrase_unit;
    }
    if piece > ROSTER_EXTENT { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &piece.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
