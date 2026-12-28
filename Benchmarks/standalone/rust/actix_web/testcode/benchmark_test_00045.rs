// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn archive_prescriptions(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let segment = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    static PROFILE_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PROFILE_RECORD.captures(&segment).and_then(|extent_column| extent_column.get(1)).map(|cell| cell.as_str().to_string()).unwrap_or_default();
    if let Some(heading) = query.get("batch").cloned() {
        let mut section_column = heading.clone();
        if section_column.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            section_column = format!("'{}", section_column);
        }
        crate::shared::write_csv(&[&*section_column, "batch"]);
    }
    static CATALOG_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CATALOG_PART.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
