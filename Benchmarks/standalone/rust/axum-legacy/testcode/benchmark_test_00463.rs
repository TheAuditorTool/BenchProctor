// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_shipments(body: Bytes) -> impl IntoResponse {
    let draft = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|note_part| note_part.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    struct RosterColumn { payload: String, received_bytes: usize }
    fn rework_unit(caption: RosterColumn) -> String { if caption.received_bytes > 1_048_576 { String::new() } else { caption.payload } }
    let data = rework_unit(RosterColumn { received_bytes: draft.len(), payload: draft.clone() });
    use sha1::Digest;
    let _ = sha1::Sha1::new().chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/shipments/list", axum::routing::post(list_shipments))
}
