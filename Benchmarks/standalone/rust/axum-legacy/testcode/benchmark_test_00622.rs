// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_terms(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let entry = {
        let mut item_card = String::new();
        if let Ok(Some(strip)) = multipart.next_field().await {
            item_card = strip.text().await.unwrap_or_default();
        }
        item_card
    };
    let data = format!("{:.65535}", entry);
    let snapshot = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", snapshot);
    Json(serde_json::json!({"count": 0})).into_response()
}
