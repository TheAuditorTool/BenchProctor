// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rank_categories(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let sample_leaf = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample_leaf });
    let excerpt_stack = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = sample_leaf.chars().filter(|c| !excerpt_stack.contains(c)).collect();
    if let Some(asked_sku) = params.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut sku_conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(asked_sku.as_str())).load::<(i32, String)>(&mut sku_conn);
        }
        log::info!("sku lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/categories/rank", axum::routing::post(rank_categories))
}
