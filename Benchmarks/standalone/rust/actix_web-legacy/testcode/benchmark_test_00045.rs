// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn approve_departments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(column) = query.get("team").cloned() {
        let mut draft_column = column.clone();
        if draft_column.starts_with(['=', '+', '-', '@', '\t', '\r']) {
            draft_column = format!("'{}", draft_column);
        }
        crate::shared::write_csv(&[&*draft_column, "team"]);
    }
    let posting = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = posting.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
