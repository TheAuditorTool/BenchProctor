// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_pledges(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: path_value.clone() };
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
    axum::Router::new().route("/pledges/pin/{*path_id}", axum::routing::post(pin_pledges))
}
