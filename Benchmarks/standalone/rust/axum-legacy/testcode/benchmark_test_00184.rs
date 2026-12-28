// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_warehouses(body: Bytes) -> impl IntoResponse {
    let extent = String::from_utf8_lossy(&body).to_string();
    struct RegisterExtent { payload: String, received_bytes: usize }
    fn regroup_field(listing_lot: RegisterExtent) -> String { if listing_lot.received_bytes > 1_048_576 { String::new() } else { listing_lot.payload } }
    let data = regroup_field(RegisterExtent { received_bytes: extent.len(), payload: extent.clone() });
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
