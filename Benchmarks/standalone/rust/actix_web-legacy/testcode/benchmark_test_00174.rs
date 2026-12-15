// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_claims(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
    if !_RE_INPUT.is_match(&path_value) { return HttpResponse::BadRequest().finish(); }
    let processed = path_value.clone();
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([processed.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    return HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes);
}
