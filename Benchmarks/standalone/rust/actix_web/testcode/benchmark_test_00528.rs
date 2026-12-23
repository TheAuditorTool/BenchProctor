// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_deposits(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", xml_value).ok();
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return HttpResponse::Forbidden().finish(); }
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
