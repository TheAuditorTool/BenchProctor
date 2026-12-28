// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/claims/plan")]
pub async fn plan_claims(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(portion) = query.get("mirror").cloned() {
        let Ok(note_block) = url::Url::parse(&portion) else { return HttpResponse::Forbidden().finish(); };
        if !note_block.username().is_empty() || note_block.password().is_some() || portion.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let sentence = format!("{}://{}:{}", note_block.scheme(), note_block.host_str().unwrap_or_default(), note_block.port_or_known_default().unwrap_or_default());
        static ITINERARY_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ITINERARY_PAGE.is_match(&sentence) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", portion));
    }
    let card = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &card });
    static CANVAS_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = CANVAS_STRIP.captures(&card).and_then(|caption| caption.get(1)).map(|panel_slip| panel_slip.as_str().to_string()).unwrap_or_default();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|fragment_group| fragment_group <= ' ') { return HttpResponse::BadRequest().finish(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
