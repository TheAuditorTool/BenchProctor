// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/segments/estimate")]
pub async fn estimate_segments(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(element) = query.get("callback").cloned() {
        let Ok(sample_slip) = url::Url::parse(&element) else { return HttpResponse::Forbidden().finish(); };
        if !sample_slip.username().is_empty() || sample_slip.password().is_some() || element.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let piece = format!("{}://{}:{}", sample_slip.scheme(), sample_slip.host_str().unwrap_or_default(), sample_slip.port_or_known_default().unwrap_or_default());
        static OUTLINE_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !OUTLINE_ENTRY.is_match(&piece) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("callback={}", element));
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut data = raw_body.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
