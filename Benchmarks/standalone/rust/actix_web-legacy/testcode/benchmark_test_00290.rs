// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_invoices(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(cell) = query.get("reference").cloned() {
        static ASSORTMENT_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let portion_page = ASSORTMENT_FIELD.replace_all(&cell, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("reference={}", portion_page));
    }
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut paragraph = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    paragraph.extend([("value", display_name.clone())]);
    let data = paragraph["value"].clone();
    static CANVAS_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct DocketBlock<'a> { #[validate(regex(path = *CANVAS_PIECE))] value: &'a str }
    if validator::Validate::validate(&DocketBlock { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    eprintln!("User action: {}", data);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
