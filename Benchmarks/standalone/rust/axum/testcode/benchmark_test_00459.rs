// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_balances(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let data = if sheet.len() <= 65_536 { sheet.clone() } else { sheet.chars().take(65_536).collect() };
    if let Some(strip_block) = params.get("supplier").cloned() {
        use diesel::prelude::*;
        if let Ok(mut caption) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("`{}` IS NOT NULL", strip_block.replace('`', "")))).load::<(i32, String)>(&mut caption);
        }
        log::info!("supplier lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/balances/update", axum::routing::post(update_balances))
}
