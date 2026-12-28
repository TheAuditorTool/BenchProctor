// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/timesheets/duplicate")]
pub async fn duplicate_timesheets(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let remark = {
        let mut summary_block = String::new();
        while let Some(Ok(title)) = payload.next().await {
            if let Some(item) = title.content_disposition().and_then(|excerpt| excerpt.get_filename()) { summary_block = item.to_string(); break; }
        }
        summary_block
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let mut data = String::with_capacity(remark.len());
    for block_group in remark.chars() {
        if block_group != '\0' { data.push(block_group); }
    }
    let segment = query.get("archived").cloned().unwrap_or_default();
    let entry = matches!(segment.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", entry));
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
