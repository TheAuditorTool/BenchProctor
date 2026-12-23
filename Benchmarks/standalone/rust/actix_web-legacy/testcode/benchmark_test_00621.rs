// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/addresses/reschedule")]
pub async fn reschedule_addresses(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let text = query.get("id").cloned().unwrap_or_default();
    let data = if text.len() <= 65_536 { text.clone() } else { text.chars().take(65_536).collect() };
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
