// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn schedule_badges(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    let encoded = ammonia::clean(&data);
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/badges/schedule/*path_id", axum::routing::post(schedule_badges))
}
