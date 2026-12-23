// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn lock_lots(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let sentence = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = xml_value.chars().filter(|c| !sentence.contains(c)).collect();
    let sheet_batch = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::write(format!("/var/app/data/{}", sheet_batch), "data").await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
