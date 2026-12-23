// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn archive_positions(body: web::Bytes) -> HttpResponse {
    let title = String::from_utf8_lossy(&body).to_string();
    static LAYOUT_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = LAYOUT_ROW.captures(&title).and_then(|detail_column| detail_column.get(1)).map(|segment| segment.as_str().to_string()).unwrap_or_default();
    static CANVAS_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let cell = CANVAS_ITEM.replace_all(&data, "****").to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", cell).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
