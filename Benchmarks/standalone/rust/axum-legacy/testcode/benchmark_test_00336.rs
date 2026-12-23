// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn close_tours(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let caption = {
        let mut entry_slip = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(excerpt) = _field.file_name() { entry_slip = excerpt.to_string(); break; }
        }
        entry_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &caption });
    let heading = caption.trim();
    let data = match heading.len() {
        0 => String::new(),
        n if n > 65_536 => heading.chars().take(65_536).collect(),
        _ => heading.to_string(),
    };
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Some(display_name) = found else { return (StatusCode::NOT_FOUND, "").into_response(); };
    if display_name.is_empty() { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
