// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn publish_customers(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(paragraph) = query.get("label").cloned() {
        static ITINERARY_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        #[derive(validator::Validate)]
        struct DocketBatch<'a> { #[validate(regex(path = *ITINERARY_RECORD))] value: &'a str }
        if validator::Validate::validate(&DocketBatch { value: &paragraph }).is_err() { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("label={}", paragraph));
    }
    let topic_sheet = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &topic_sheet });
    let data = match topic_sheet.chars().next() { Some(_) => topic_sheet.clone(), None => "default".to_string() };
    static BLUEPRINT_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !BLUEPRINT_EXTENT.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
