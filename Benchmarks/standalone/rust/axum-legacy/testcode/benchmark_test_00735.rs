// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_carriers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let portion = {
        let mut section_group = String::new();
        while let Ok(Some(item)) = multipart.next_field().await {
            if let Some(remark) = item.file_name() { section_group = remark.to_string(); break; }
        }
        section_group
    };
    let listing = std::collections::HashMap::from([("value", portion.clone())]);
    let data = listing.get("value").cloned().unwrap_or_default();
    let sample_piece = data.parse::<f64>().unwrap_or(0.0).to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", sample_piece));
    Json(serde_json::json!({"department": _department})).into_response()
}
