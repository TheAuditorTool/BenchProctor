// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/badges/reserve")]
pub async fn reserve_badges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let posting = {
        let mut content_page = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(phrase) = _field.content_disposition().and_then(|tile| tile.get_filename()) { content_page = phrase.to_string(); break; }
        }
        content_page
    };
    tokio::task_local! { static OUTLINE_ROW: String; }
    let data = OUTLINE_ROW.scope(posting.clone(), async { OUTLINE_ROW.with(|value| value.clone()) }).await;
    let mut passage: Vec<char> = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".chars().collect();
    fastrand::shuffle(&mut passage);
    let invite_code: String = passage[..10].iter().collect();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
