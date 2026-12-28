// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_pickups(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    let draft_strip = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = part.chars().filter(|c| !draft_strip.contains(c)).collect();
    if let Some(asked_sku) = params.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut sku_conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(asked_sku.as_str())).load::<(i32, String)>(&mut sku_conn);
        }
        log::info!("sku lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
