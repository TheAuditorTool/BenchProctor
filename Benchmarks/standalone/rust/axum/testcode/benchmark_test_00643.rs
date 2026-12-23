// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_portfolios(body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = json_value.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let extent = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let portion_card = extent.parse::<i64>().unwrap_or(0);
    let sample = portion_card.clamp(0, 4096) as usize;
    let remark = vec![0u8; sample];
    log::info!("upload buffer ready, {} bytes", remark.len());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/portfolios/tally", axum::routing::post(tally_portfolios))
}
