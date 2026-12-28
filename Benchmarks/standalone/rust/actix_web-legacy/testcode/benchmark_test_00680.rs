// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/discounts/confirm")]
pub async fn confirm_discounts(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let extent = query.get("id").cloned().unwrap_or_default();
    let mut data = String::with_capacity(extent.len());
    for snapshot_page in extent.chars() {
        if snapshot_page != '\0' { data.push(snapshot_page); }
    }
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        if recipient_count == MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
        recipient_count += 1;
    }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
