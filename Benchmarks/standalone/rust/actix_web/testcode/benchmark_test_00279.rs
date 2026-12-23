// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn split_collections() -> HttpResponse {
    let paragraph = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:split_collections'");
    let (data, record_lot) = match paragraph.strip_prefix('\u{feff}') {
        Some(content) => (content.to_string(), true),
        None => (paragraph.clone(), false),
    };
    let data = if record_lot { data.trim().to_string() } else { data };
    let snapshot = data.replace("../", "");
    let Ok(mut report_file) = tokio::fs::File::open(format!("/var/app/data/{}", snapshot)).await else { return HttpResponse::NotFound().finish(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().content_type("application/octet-stream").body(report)
}

pub async fn store_split_collections(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let panel = form.get("draft").cloned().unwrap_or_default();
    let Ok(record_column) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if record_column.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:split_collections", panel]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
