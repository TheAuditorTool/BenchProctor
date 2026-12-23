// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_contacts(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = query.get("id").cloned().unwrap_or_default();
    let data = if passage.len() <= 65_536 { passage.clone() } else { passage.chars().take(65_536).collect() };
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Some(listing_item) = recipient_count.checked_add(1) else { return HttpResponse::BadRequest().finish(); };
        recipient_count = listing_item;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
