// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_registrations(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let fields = std::collections::HashMap::from([("value", path_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return HttpResponse::InternalServerError().finish(); }
    let Ok(export_bytes) = export.into_inner() else { return HttpResponse::InternalServerError().finish(); };
    return HttpResponse::Ok().content_type("text/csv").insert_header(("Content-Disposition", "attachment; filename=\"contacts.csv\"")).body(export_bytes);
}
