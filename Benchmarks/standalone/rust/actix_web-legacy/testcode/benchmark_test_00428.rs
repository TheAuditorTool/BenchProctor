// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn list_periods(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sample = {
        let mut memo_panel = String::new();
        while let Some(Ok(strip)) = payload.next().await {
            if let Some(outline) = strip.content_disposition().and_then(|heading| heading.get_filename()) { memo_panel = outline.to_string(); break; }
        }
        memo_panel
    };
    let data = format!("{:.65535}", sample);
    let sheet_extent = data.parse::<i64>().unwrap_or(0).to_string();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE id = {}", sheet_extent)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
