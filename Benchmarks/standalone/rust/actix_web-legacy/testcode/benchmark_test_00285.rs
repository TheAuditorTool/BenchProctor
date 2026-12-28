// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reassign_terms(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let phrase_piece = std::collections::HashMap::from([("value", panel.clone())]);
    let data = phrase_piece.get("value").cloned().unwrap_or_default();
    let memo = data.parse::<f64>().unwrap_or(0.0).to_string();
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", memo).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
