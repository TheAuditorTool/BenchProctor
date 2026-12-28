// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn merge_agreements(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let segment = {
        let mut paragraph_record = String::new();
        if let Some(Ok(mut record)) = payload.next().await {
            let mut cell: Vec<u8> = Vec::new();
            while let Some(Ok(excerpt)) = record.next().await {
                cell.extend_from_slice(&excerpt);
            }
            paragraph_record = String::from_utf8_lossy(&cell).to_string();
        }
        paragraph_record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let data = format!("{:.65535}", segment);
    if let Some(heading_page) = query.get("group").cloned() {
        static PROFILE_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PROFILE_ENTRY.is_match(&heading_page) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", heading_page));
    }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
