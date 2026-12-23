// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rate_projects(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let entry = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = xml_value.chars().filter(|c| !entry.contains(c)).collect();
    let posting_group = data.replace("../", "");
    tokio::fs::write(format!("/var/app/data/{}", posting_group), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
