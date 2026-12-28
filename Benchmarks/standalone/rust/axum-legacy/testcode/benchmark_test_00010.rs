// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn unlock_positions(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let listing = params.get("id").cloned().unwrap_or_default();
    let data: String = listing.chars().take(1_048_576).collect();
    let mut panel_block = data.clone();
    if panel_block.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        panel_block = format!("'{}", panel_block);
    }
    let panel_block = format!("\"{}\"", panel_block.replace('"', "\"\""));
    let contact_row = [panel_block.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
