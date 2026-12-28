// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/campaigns/tally")]
pub async fn tally_campaigns(req: HttpRequest) -> HttpResponse {
    let panel = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if panel.len() <= 65_536 { panel.clone() } else { panel.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut row_part) = diesel::SqliteConnection::establish(":memory:") {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut row_part);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
