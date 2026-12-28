// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_deposits(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment = query.get("id").cloned().unwrap_or_default();
    let mut data = String::with_capacity(segment.len());
    for block_column in segment.chars() {
        if block_column != '\0' { data.push(block_column); }
    }
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        recipient_count += 1;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
