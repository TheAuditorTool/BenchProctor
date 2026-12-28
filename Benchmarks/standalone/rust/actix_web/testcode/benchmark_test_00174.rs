// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn prioritize_segments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", row).ok();
    if let Some(sample_stack) = query.get("direction").cloned() {
        static PALETTE_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PALETTE_RECORD.is_match(&sample_stack) { return HttpResponse::BadRequest().finish(); }
        log::info!("direction set to {}", sample_stack);
    }
    let item = "/var/app/data";
    let column_slip = tokio::fs::canonicalize(format!("{}/{}", item, data)).await.unwrap_or_default();
    if !column_slip.starts_with(item) { return HttpResponse::Forbidden().finish(); }
    let snapshot_strip = column_slip.to_string_lossy().to_string();
    tokio::fs::remove_file(&snapshot_strip).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
