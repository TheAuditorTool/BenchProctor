// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_bookings(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(record) = query.get("mirror").cloned() {
        let Ok(item_extent) = url::Url::parse(&record) else { return HttpResponse::Forbidden().finish(); };
        if !item_extent.username().is_empty() || item_extent.password().is_some() || record.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let chunk = format!("{}://{}:{}", item_extent.scheme(), item_extent.host_str().unwrap_or_default(), item_extent.port_or_known_default().unwrap_or_default());
        static ASSORTMENT_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ASSORTMENT_STACK.is_match(&chunk) { return HttpResponse::Forbidden().finish(); }
        log::info!("mirror set to {}", record);
    }
    let posting = form.get("field").cloned().unwrap_or_default();
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = posting.chars().filter(|c| !invisible.contains(c)).collect();
    let sample = format!("https://cdn.edgecdn.io/catalog/{}", urlencoding::encode(data.as_str()));
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&sample).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
