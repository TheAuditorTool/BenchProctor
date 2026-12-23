// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_stores(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut memo_slip = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(column) = _field.file_name() { memo_slip = column.to_string(); break; }
        }
        memo_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let heading = block.trim();
    let data = match heading.len() {
        0 => String::new(),
        n if n > 65_536 => heading.chars().take(65_536).collect(),
        _ => heading.to_string(),
    };
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let display_name = found.unwrap();
    if display_name.is_empty() { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
