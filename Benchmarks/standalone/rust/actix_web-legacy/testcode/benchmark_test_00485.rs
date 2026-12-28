// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/projects/review")]
pub async fn review_projects(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(posting) = query.get("direction").cloned() {
        static LAYOUT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !LAYOUT_ROW.is_match(&posting) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", posting);
    }
    let listing_extent = url::form_urlencoded::parse(&body).filter(|(clause, _)| clause == "tag").map(|(_, paragraph)| paragraph.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing_extent });
    struct PortfolioItem { value: String }
    let PortfolioItem { value: data } = PortfolioItem { value: listing_extent.clone() };
    crate::shared::write_csv(&[&*data, "data"]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
