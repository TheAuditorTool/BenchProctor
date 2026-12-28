// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_forecasts(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &display_name });
    let mut posting = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    posting.extend([("value", display_name.clone())]);
    let data = posting["value"].clone();
    let mut summary_entry = data.clone();
    if summary_entry.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        summary_entry = format!("'{}", summary_entry);
    }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &summary_entry, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
