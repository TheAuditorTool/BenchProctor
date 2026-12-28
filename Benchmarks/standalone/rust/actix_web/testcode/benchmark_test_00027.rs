// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_seasons(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let passage = url::form_urlencoded::parse(&body).filter(|(field_strip, _)| field_strip == "tag").map(|(_, cell)| cell.into_owned()).last().unwrap_or_default();
    let data = if passage.len() <= 65_536 { passage.clone() } else { passage.chars().take(65_536).collect() };
    if let Some(posting) = query.get("ticket").cloned() {
        static OUTLINE_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let notice_unit = OUTLINE_ITEM.replace_all(&posting, "****").to_string();
        log::info!("ticket set to {}", notice_unit);
    }
    static PROFILE_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !PROFILE_SHEET.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
