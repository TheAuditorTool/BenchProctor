// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_donations(body: web::Bytes) -> HttpResponse {
    let element = url::form_urlencoded::parse(&body).filter(|(page_unit, _)| page_unit == "tag").map(|(_, detail)| detail.into_owned()).last().unwrap_or_default();
    let data = match element.chars().next() { Some(_) => element.clone(), None => "default".to_string() };
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", data))).finish()
}
