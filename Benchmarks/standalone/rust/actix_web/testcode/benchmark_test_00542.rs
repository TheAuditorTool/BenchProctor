// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};
use futures_util::StreamExt;

pub async fn track_registrations(web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(sentence) = query.get("callback").cloned() {
        let Ok(topic_tile) = url::Url::parse(&sentence) else { return HttpResponse::Forbidden().finish(); };
        if !topic_tile.username().is_empty() || topic_tile.password().is_some() || sentence.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let slot = format!("{}://{}:{}", topic_tile.scheme(), topic_tile.host_str().unwrap_or_default(), topic_tile.port_or_known_default().unwrap_or_default());
        static PROFILE_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !PROFILE_PANEL.is_match(&slot) { return HttpResponse::Forbidden().finish(); }
        log::info!("callback set to {}", sentence);
    }
    let upload_name = {
        let mut _fname = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(_f) = _field.content_disposition().and_then(|_cd| _cd.get_filename()) { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    let element = match upload_name.as_str() { "status" => "https://api.priv.local/status", "catalog" => "https://cdn.edgecdn.io/catalog", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    if let Ok(_client) = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build() {
        _client.get(&element).send().await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
