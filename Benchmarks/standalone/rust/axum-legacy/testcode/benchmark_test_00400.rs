// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn show_batches(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let title = path_id.clone();
    struct RosterTile { payload: String, received_bytes: usize }
    fn regroup_sheet(cell_tile: RosterTile) -> String { if cell_tile.received_bytes > 1_048_576 { String::new() } else { cell_tile.payload } }
    let data = regroup_sheet(RosterTile { received_bytes: title.len(), payload: title.clone() });
    if let Some(column) = params.get("service").cloned() {
        let text = match column.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("service set to {}", text);
    }
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(_probe) = _client.head(&data).send().await else { return (StatusCode::BAD_GATEWAY, "").into_response(); };
    if !_probe.status().is_success() { return (StatusCode::BAD_GATEWAY, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
