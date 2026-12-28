// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/proposals/approve")]
pub async fn approve_proposals(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let segment = {
        let mut draft_entry = String::new();
        if let Some(Ok(mut excerpt)) = payload.next().await {
            let mut cell: Vec<u8> = Vec::new();
            while let Some(Ok(record)) = excerpt.next().await {
                cell.extend_from_slice(&record);
            }
            draft_entry = String::from_utf8_lossy(&cell).to_string();
        }
        draft_entry
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let data = format!("{:.65535}", segment);
    if let Some(block_line) = query.get("group").cloned() {
        static CATALOG_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CATALOG_BLOCK.is_match(&block_line) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", block_line));
    }
    let mut slot_tile = data.clone();
    if slot_tile.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        slot_tile = format!("'{}", slot_tile);
    }
    crate::shared::write_csv(&[&*slot_tile, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
