// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_estimates(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let entry = params.get("ratio").cloned().unwrap_or_default();
    let field_slip = entry.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("ratio set to {}", field_slip);
    let element = {
        let mut text = String::new();
        while let Ok(Some(sentence)) = multipart.next_field().await {
            if let Some(note_part) = sentence.file_name() { text = note_part.to_string(); break; }
        }
        text
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &element });
    tokio::task_local! { static EDITION_ITEM: String; }
    let data = EDITION_ITEM.scope(element.clone(), async { EDITION_ITEM.with(|value| value.clone()) }).await;
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_tier".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
