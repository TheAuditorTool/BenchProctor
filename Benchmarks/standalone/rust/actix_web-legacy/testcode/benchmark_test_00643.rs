// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/channels/archive")]
pub async fn archive_channels(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if referer_value.len() <= 65_536 { referer_value.clone() } else { referer_value.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut entry_leaf) = diesel::SqliteConnection::establish(":memory:") {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut entry_leaf);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
