// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/campaigns/publish")]
pub async fn publish_campaigns(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let entry = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = entry.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(topic_lot) = query.get("callback").cloned() {
        let Ok(chunk) = url::Url::parse(&topic_lot) else { return HttpResponse::Forbidden().finish(); };
        if !chunk.username().is_empty() || chunk.password().is_some() || topic_lot.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let text = format!("{}://{}:{}", chunk.scheme(), chunk.host_str().unwrap_or_default(), chunk.port_or_known_default().unwrap_or_default());
        static OUTLINE_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !OUTLINE_PIECE.is_match(&text) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", topic_lot));
    }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
