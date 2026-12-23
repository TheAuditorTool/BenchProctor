// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/drivers/archive")]
pub async fn archive_drivers(req: HttpRequest) -> HttpResponse {
    let tile = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ITINERARY_ITEM: String; }
    let data = ITINERARY_ITEM.scope(tile.clone(), async { ITINERARY_ITEM.with(|value| value.clone()) }).await;
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}
