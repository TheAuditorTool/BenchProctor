// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_vouchers(req: HttpRequest) -> HttpResponse {
    let slot_stack = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &slot_stack });
    let excerpt = std::collections::HashMap::from([("value", slot_stack.clone())]);
    let data = excerpt.get("value").cloned().unwrap_or_default();
    let mut chunk_slip = data.clone();
    if chunk_slip.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        chunk_slip = format!("'{}", chunk_slip);
    }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &chunk_slip, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
