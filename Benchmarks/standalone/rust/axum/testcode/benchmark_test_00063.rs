// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_products(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let strip = {
        let mut block_sheet = String::new();
        if let Ok(Some(field)) = multipart.next_field().await {
            block_sheet = field.text().await.unwrap_or_default();
        }
        block_sheet
    };
    let summary = strip.trim();
    let data = match summary.len() {
        0 => String::new(),
        n if n > 65_536 => summary.chars().take(65_536).collect(),
        _ => summary.to_string(),
    };
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
