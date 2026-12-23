// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn list_expenses(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let excerpt = url::form_urlencoded::parse(&body).filter(|(remark_line, _)| remark_line == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let subject = excerpt.trim();
    let data = match subject.len() {
        0 => String::new(),
        n if n > 65_536 => subject.chars().take(65_536).collect(),
        _ => subject.to_string(),
    };
    let Ok(parsed) = url::Url::parse(&data) else { return HttpResponse::Forbidden().finish(); };
    if !parsed.username().is_empty() || parsed.password().is_some() || data.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
    let origin = format!("{}://{}:{}", parsed.scheme(), parsed.host_str().unwrap_or_default(), parsed.port_or_known_default().unwrap_or_default());
    static _RE_ORIGIN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
    if !_RE_ORIGIN.is_match(&origin) { return HttpResponse::Forbidden().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
