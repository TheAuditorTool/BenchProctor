// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reserve_courses(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let summary = url::form_urlencoded::parse(&body).filter(|(tile_card, _)| tile_card == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let excerpt = summary.trim();
    let data = match excerpt.len() {
        0 => String::new(),
        n if n > 65_536 => excerpt.chars().take(65_536).collect(),
        _ => excerpt.to_string(),
    };
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^https?://(api\\.priv\\.local|cdn\\.edgecdn\\.io)").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/courses/reserve", actix_web::web::post().to(reserve_courses));
}
