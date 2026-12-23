// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_trips(body: web::Bytes) -> HttpResponse {
    let draft = url::form_urlencoded::parse(&body).filter(|(page_panel, _)| page_panel == "tag").map(|(_, column)| column.into_owned()).last().unwrap_or_default();
    let part = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = draft.chars().filter(|c| !part.contains(c)).collect();
    static CATALOG_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct ScrollRow<'a> { #[validate(regex(path = *CATALOG_RECORD))] value: &'a str }
    if validator::Validate::validate(&ScrollRow { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
