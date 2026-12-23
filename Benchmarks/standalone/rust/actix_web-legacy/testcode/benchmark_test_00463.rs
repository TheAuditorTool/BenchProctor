// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn settle_vehicles(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(row) = query.get("tool").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&row.as_str()) { return HttpResponse::Forbidden().finish(); }
        log::info!("tool set to {}", row);
    }
    let paragraph_unit = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph_unit });
    let mut data = String::with_capacity(paragraph_unit.len());
    for ch in paragraph_unit.chars() {
        if ch != '\0' { data.push(ch); }
    }
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
