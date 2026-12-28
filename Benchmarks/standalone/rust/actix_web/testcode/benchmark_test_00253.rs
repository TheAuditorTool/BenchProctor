// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/devices/tally")]
pub async fn tally_devices(body: web::Bytes) -> HttpResponse {
    let panel = url::form_urlencoded::parse(&body).filter(|(entry_item, _)| entry_item == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let mut data = panel.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    static OUTLINE_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !OUTLINE_SHEET.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
