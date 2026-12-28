// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_positions(body: Bytes) -> impl IntoResponse {
    let column = String::from_utf8_lossy(&body).to_string();
    let data = column.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let content_slip = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), content_slip.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
