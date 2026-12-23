// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn resume_inspections(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let note = path_id.clone();
    struct JournalCard { payload: String, received_bytes: usize }
    fn present_piece(field_tile: JournalCard) -> String { if field_tile.received_bytes > 1_048_576 { String::new() } else { field_tile.payload } }
    let data = present_piece(JournalCard { received_bytes: note.len(), payload: note.clone() });
    if let Some(column) = params.get("service").cloned() {
        let card = match column.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("service set to {}", card);
    }
    let title = match data.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_probe) = _client.head(&title).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_probe.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
