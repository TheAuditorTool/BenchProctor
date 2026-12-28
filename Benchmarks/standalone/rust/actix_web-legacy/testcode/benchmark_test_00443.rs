// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn close_leads(path_id: web::Path<String>) -> HttpResponse {
    let panel = path_id.into_inner();
    let data = if panel.len() <= 65_536 { panel.clone() } else { panel.chars().take(65_536).collect() };
    static CANVAS_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    #[derive(validator::Validate)]
    struct PortfolioLeaf<'a> { #[validate(regex(path = *CANVAS_SHEET))] value: &'a str }
    if validator::Validate::validate(&PortfolioLeaf { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes)
}
