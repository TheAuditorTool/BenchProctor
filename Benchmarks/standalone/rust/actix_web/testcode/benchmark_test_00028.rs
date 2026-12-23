// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

#[actix_web::post("/allocations/reserve")]
pub async fn reserve_allocations(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(clause) = query.get("theme").cloned() {
        static CATALOG_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !CATALOG_STRIP.is_match(&clause) { return HttpResponse::BadRequest().finish(); }
        log::info!("theme set to {}", clause);
    }
    let strip_lot = {
        let mut portion = String::new();
        if let Some(Ok(mut sheet)) = payload.next().await {
            let mut block: Vec<u8> = Vec::new();
            while let Some(Ok(subject_sheet)) = sheet.next().await {
                block.extend_from_slice(&subject_sheet);
            }
            portion = String::from_utf8_lossy(&block).to_string();
        }
        portion
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip_lot });
    static LINEUP_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LINEUP_STRIP.captures(&strip_lot).and_then(|draft| draft.get(1)).map(|extent| extent.as_str().to_string()).unwrap_or_default();
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
