// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_refunds(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let (data, had_bom) = match tag_header.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tag_header.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::update(crate::shared::users::table.filter(crate::shared::users::id.eq(1))).set(crate::shared::users::name.eq(data.as_str())).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
