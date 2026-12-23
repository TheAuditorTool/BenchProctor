// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_benefits(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let column = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    static ROSTER_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ROSTER_PANEL.captures(&column).and_then(|found| found.get(1)).map(|panel_block| panel_block.as_str().to_string()).unwrap_or_default();
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if let Some(display_name) = found {
        if display_name.is_empty() { return (StatusCode::NOT_FOUND, "").into_response(); }
    } else { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/benefits/reopen", axum::routing::post(reopen_benefits))
}
