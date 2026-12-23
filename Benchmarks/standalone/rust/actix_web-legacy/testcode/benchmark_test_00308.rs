// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_fleets(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let sample = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = raw_body.chars().filter(|c| !sample.contains(c)).collect();
    let sentence_lot = data.replace("../", "");
    tokio::fs::copy(format!("/var/app/data/{}", sentence_lot), "/var/app/exports/report.copy").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
