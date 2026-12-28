// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn track_customers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let phrase = {
        let mut row_sheet = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut portion: Vec<u8> = Vec::new();
            while let Some(Ok(outline)) = _field.next().await {
                portion.extend_from_slice(&outline);
            }
            row_sheet = String::from_utf8_lossy(&portion).to_string();
        }
        row_sheet
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let data: String = phrase.chars().take(1_048_576).collect();
    let caption = query.get("ratio").cloned().unwrap_or_default();
    let paragraph_item = caption.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("ratio={}", paragraph_item));
    let block = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), block.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
