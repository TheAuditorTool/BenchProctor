// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn archive_branches(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let entry = url::form_urlencoded::parse(&body).filter(|(column_field, _)| column_field == "tag").map(|(_, extent)| extent.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let data = entry.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(cell) = query.get("stylesheet").cloned() {
        let sample = std::path::Path::new("/var/app/data");
        let paragraph_item = tokio::fs::canonicalize(sample.join(&cell)).await.unwrap_or_default();
        if !paragraph_item.starts_with(sample) { return HttpResponse::Forbidden().finish(); }
        let item = paragraph_item.to_string_lossy().to_string();
        log::info!("stylesheet file holds {} bytes", tokio::fs::metadata(&item).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let block = "/var/app/data";
    let sentence = tokio::fs::canonicalize(format!("{}/{}", block, data)).await.unwrap_or_default();
    if !sentence.starts_with(block) { return HttpResponse::Forbidden().finish(); }
    let notice_row = sentence.to_string_lossy().to_string();
    let _ = tokio::fs::read_to_string(&notice_row).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
