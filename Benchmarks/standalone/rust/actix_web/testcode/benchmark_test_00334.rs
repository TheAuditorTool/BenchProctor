// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/shifts/plan")]
pub async fn plan_shifts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(block) = query.get("theme").cloned() {
        static OUTLINE_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !OUTLINE_SLIP.is_match(&block) { return HttpResponse::BadRequest().finish(); }
        log::info!("theme set to {}", block);
    }
    let posting_sheet = {
        let mut draft = String::new();
        if let Some(Ok(mut clause)) = payload.next().await {
            let mut extent: Vec<u8> = Vec::new();
            while let Some(Ok(column_tile)) = clause.next().await {
                extent.extend_from_slice(&column_tile);
            }
            draft = String::from_utf8_lossy(&extent).to_string();
        }
        draft
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &posting_sheet });
    static CATALOG_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CATALOG_PART.captures(&posting_sheet).and_then(|sheet| sheet.get(1)).map(|section| section.as_str().to_string()).unwrap_or_default();
    static OUTLINE_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !OUTLINE_BATCH.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
