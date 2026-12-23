// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_accounts(body: web::Bytes) -> HttpResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match display_name.chars().next() { Some(_) => display_name.clone(), None => "default".to_string() };
    static LAYOUT_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let title = LAYOUT_RECORD.replace_all(&data, "****").to_string();
    eprintln!("User action: {}", title);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
