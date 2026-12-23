// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_workorders(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut title_batch = String::new();
        while let Ok(Some(note)) = multipart.next_field().await {
            if let Some(cell) = note.file_name() { title_batch = cell.to_string(); break; }
        }
        title_batch
    };
    let listing = std::collections::HashMap::from([("value", sample.clone())]);
    let data = listing.get("value").cloned().unwrap_or_default();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
