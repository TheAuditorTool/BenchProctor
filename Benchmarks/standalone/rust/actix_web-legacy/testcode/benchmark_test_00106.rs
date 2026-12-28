// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn unlock_itineraries(body: web::Bytes) -> HttpResponse {
    let strip = url::form_urlencoded::parse(&body).filter(|(title_tile, _)| title_tile == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = strip.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).first::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
