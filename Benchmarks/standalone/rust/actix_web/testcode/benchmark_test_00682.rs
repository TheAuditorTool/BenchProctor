// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_appointments(body: web::Bytes) -> HttpResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut data = xml_value.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let _coerced = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on");
    let processed = _coerced.to_string();
    crate::shared::xpath_eval(&format!("//user[@id='{}']", processed));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
