// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_invoices(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let card_record = column.trim();
    let data = match card_record.len() {
        0 => String::new(),
        n if n > 65_536 => card_record.chars().take(65_536).collect(),
        _ => card_record.to_string(),
    };
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/invoices/tally", axum::routing::post(tally_invoices))
}
