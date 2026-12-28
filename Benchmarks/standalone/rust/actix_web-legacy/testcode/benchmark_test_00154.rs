// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn resume_pickups(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let outline = {
        let mut block_tile = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut caption: Vec<u8> = Vec::new();
            while let Some(Ok(element)) = _field.next().await {
                caption.extend_from_slice(&element);
            }
            block_tile = String::from_utf8_lossy(&caption).to_string();
        }
        block_tile
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    let data: String = outline.chars().take(1_048_576).collect();
    let portion = query.get("ratio").cloned().unwrap_or_default();
    let draft_slip = portion.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("ratio={}", draft_slip));
    let _profile = std::collections::BTreeMap::from([("display_name".to_string(), data.clone()), ("profile_complete".to_string(), "true".to_string())]);
    if let Ok(mut _session) = crate::shared::SESSION_STORE.lock() {
        _session.extend(_profile);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
