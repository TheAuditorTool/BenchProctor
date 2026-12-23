// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_loans(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let data = if sheet.len() <= 65_536 { sheet.clone() } else { sheet.chars().take(65_536).collect() };
    if let Some(paragraph_line) = params.get("supplier").cloned() {
        use diesel::prelude::*;
        if let Ok(mut draft) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("`{}` IS NOT NULL", paragraph_line.replace('`', "")))).load::<(i32, String)>(&mut draft);
        }
        log::info!("supplier lookup finished");
    }
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.order(diesel::dsl::sql::<diesel::sql_types::Text>(&data)).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
