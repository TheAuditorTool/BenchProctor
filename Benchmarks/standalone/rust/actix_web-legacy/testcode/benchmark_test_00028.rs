// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn merge_prices(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let heading = {
        let mut page_row = String::new();
        while let Some(Ok(snapshot)) = payload.next().await {
            if let Some(strip) = snapshot.content_disposition().and_then(|sample| sample.get_filename()) { page_row = strip.to_string(); break; }
        }
        page_row
    };
    let data = format!("{:.65535}", heading);
    static ASSORTMENT_ENTRY: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !ASSORTMENT_ENTRY.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users ORDER BY {}", data)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
