// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_quotes(body: web::Bytes) -> HttpResponse {
    let panel = url::form_urlencoded::parse(&body).filter(|(portion_leaf, _)| portion_leaf == "tag").map(|(_, portion)| portion.into_owned()).last().unwrap_or_default();
    let data: String = panel.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| panel.clone());
    static CANVAS_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !CANVAS_COLUMN.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
