// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn cancel_teams(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(piece) = query.get("mirror").cloned() {
        let Ok(clause_entry) = url::Url::parse(&piece) else { return HttpResponse::Forbidden().finish(); };
        if !clause_entry.username().is_empty() || clause_entry.password().is_some() || piece.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let chunk = format!("{}://{}:{}", clause_entry.scheme(), clause_entry.host_str().unwrap_or_default(), clause_entry.port_or_known_default().unwrap_or_default());
        static CANVAS_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !CANVAS_LOT.is_match(&chunk) { return HttpResponse::Forbidden().finish(); }
        log::info!("mirror set to {}", piece);
    }
    let sample = form.get("field").cloned().unwrap_or_default();
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = sample.chars().filter(|c| !invisible.contains(c)).collect();
    let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() else { return HttpResponse::InternalServerError().finish(); };
    let Ok(_delivery) = _client.post(&data).json(&serde_json::json!({"event": "export.ready"})).send().await else { return HttpResponse::BadGateway().finish(); };
    if !_delivery.status().is_success() { return HttpResponse::BadGateway().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
