// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn extend_teams(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let tile = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let passage_part = tile.trim();
    let data = match passage_part.len() {
        0 => String::new(),
        n if n > 65_536 => passage_part.chars().take(65_536).collect(),
        _ => passage_part.to_string(),
    };
    let column = query.get("archived").cloned().unwrap_or_default();
    let piece = matches!(column.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("archived set to {}", piece);
    static ASSORTMENT_PAGE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !ASSORTMENT_PAGE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    crate::shared::store_session("data", &data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
