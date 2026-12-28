// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_listings(body: Bytes) -> impl IntoResponse {
    let caption = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|part_slip| part_slip.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct RegisterField { payload: String, received_bytes: usize }
    fn combine_column(draft: RegisterField) -> String { if draft.received_bytes > 1_048_576 { String::new() } else { draft.payload } }
    let data = combine_column(RegisterField { received_bytes: caption.len(), payload: caption.clone() });
    use sha2::Digest;
    let _ = sha2::Sha256::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/listings/list", axum::routing::post(list_listings))
}
