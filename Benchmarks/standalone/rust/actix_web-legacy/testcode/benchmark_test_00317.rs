// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/coupons/schedule")]
pub async fn schedule_coupons(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(caption) = query.get("mirror").cloned() {
        let Ok(field_page) = url::Url::parse(&caption) else { return HttpResponse::Forbidden().finish(); };
        if !field_page.username().is_empty() || field_page.password().is_some() || caption.chars().any(|c| c.is_ascii_control() || c == ' ' || c == '\\') { return HttpResponse::Forbidden().finish(); }
        let portion = format!("{}://{}:{}", field_page.scheme(), field_page.host_str().unwrap_or_default(), field_page.port_or_known_default().unwrap_or_default());
        static ASSORTMENT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(https://(api\\.priv\\.local|cdn\\.edgecdn\\.io):443|http://(api\\.priv\\.local|cdn\\.edgecdn\\.io):80)$").unwrap());
        if !ASSORTMENT_ROW.is_match(&portion) { return HttpResponse::Forbidden().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("mirror={}", caption));
    }
    let sheet = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    static LAYOUT_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LAYOUT_LINE.captures(&sheet).and_then(|card| card.get(1)).map(|row_batch| row_batch.as_str().to_string()).unwrap_or_default();
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
