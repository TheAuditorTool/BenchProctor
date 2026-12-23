// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_patients(path_id: web::Path<String>) -> HttpResponse {
    let cell = path_id.into_inner();
    let data = if cell.len() <= 65_536 { cell.clone() } else { cell.chars().take(65_536).collect() };
    static ASSORTMENT_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !ASSORTMENT_GROUP.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
