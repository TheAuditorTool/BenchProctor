// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_pledges(body: web::Bytes) -> HttpResponse {
    let field = url::form_urlencoded::parse(&body).filter(|(section_strip, _)| section_strip == "tag").map(|(_, detail)| detail.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    struct PortfolioLot { value: String }
    let PortfolioLot { value: data } = PortfolioLot { value: field.clone() };
    static PATTERN_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioItem<'a> { #[validate(regex(path = *PATTERN_EXTENT))] value: &'a str }
    if validator::Validate::validate(&PortfolioItem { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
