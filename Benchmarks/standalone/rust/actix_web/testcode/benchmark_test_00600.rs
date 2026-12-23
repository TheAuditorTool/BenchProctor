// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;
use rand::rngs::SysRng;

pub async fn reopen_departments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let tile = {
        let mut memo_strip = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(posting) = _field.content_disposition().and_then(|phrase| phrase.get_filename()) { memo_strip = posting.to_string(); break; }
        }
        memo_strip
    };
    tokio::task_local! { static PALETTE_STACK: String; }
    let data = PALETTE_STACK.scope(tile.clone(), async { PALETTE_STACK.with(|value| value.clone()) }).await;
    let invite_code = uuid::Uuid::new_v4().simple().to_string();
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if _conn.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params![format!("invite:{}", data), invite_code]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/departments/reopen", actix_web::web::post().to(reopen_departments));
}
