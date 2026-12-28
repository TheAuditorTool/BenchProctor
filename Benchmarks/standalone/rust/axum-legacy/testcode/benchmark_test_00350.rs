// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_assets(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct RosterSheet { payload: String, received_bytes: usize }
    fn assemble_strip(panel_leaf: RosterSheet) -> String { if panel_leaf.received_bytes > 1_048_576 { String::new() } else { panel_leaf.payload } }
    let data = assemble_strip(RosterSheet { received_bytes: column.len(), payload: column.clone() });
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/assets/summarize", axum::routing::post(summarize_assets))
}
