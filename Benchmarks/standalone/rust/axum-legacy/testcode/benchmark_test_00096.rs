// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn review_discounts(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/discounts/review/*path_id", axum::routing::post(review_discounts))
}
