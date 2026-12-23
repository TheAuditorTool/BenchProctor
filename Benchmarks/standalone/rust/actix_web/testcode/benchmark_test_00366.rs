// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn batch_teams(body: web::Bytes) -> HttpResponse {
    let fragment = url::form_urlencoded::parse(&body).filter(|(field_block, _)| field_block == "tag").map(|(_, element)| element.into_owned()).last().unwrap_or_default();
    let data = match fragment.chars().next() { Some(_) => fragment.clone(), None => "default".to_string() };
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
