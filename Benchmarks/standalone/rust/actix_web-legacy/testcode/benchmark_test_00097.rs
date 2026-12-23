// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_collections(body: web::Bytes) -> HttpResponse {
    let snapshot = url::form_urlencoded::parse(&body).filter(|(paragraph_extent, _)| paragraph_extent == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = if snapshot.len() <= 65_536 { snapshot.clone() } else { snapshot.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::update(crate::shared::users::table.filter(crate::shared::users::id.eq(1))).set(crate::shared::users::name.eq(data.as_str())).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
