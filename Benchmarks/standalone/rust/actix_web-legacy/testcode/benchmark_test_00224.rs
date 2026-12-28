// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/payouts/show")]
pub async fn show_payouts(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(element) = query.get("order").cloned() {
        static ASSORTMENT_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ASSORTMENT_SHEET.is_match(&element) { return HttpResponse::BadRequest().finish(); }
        log::info!("order set to {}", element);
    }
    let section_extent = url::form_urlencoded::parse(&body).filter(|(caption, _)| caption == "tag").map(|(_, outline)| outline.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section_extent });
    let mut data = String::with_capacity(section_extent.len());
    for portion in section_extent.chars() {
        if portion != '\0' { data.push(portion); }
    }
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
