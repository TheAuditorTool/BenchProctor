// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_warranties(body: Bytes) -> impl IntoResponse {
    let piece = String::from_utf8_lossy(&body).to_string();
    let data = if piece.len() <= 65_536 { piece.clone() } else { piece.chars().take(65_536).collect() };
    let mut portion_lot = data.clone();
    if portion_lot.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        portion_lot = format!("'{}", portion_lot);
    }
    let portion_lot = format!("\"{}\"", portion_lot.replace('"', "\"\""));
    let contact_row = [portion_lot.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
