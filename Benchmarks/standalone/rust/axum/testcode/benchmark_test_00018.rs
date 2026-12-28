// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn track_installments(Path(path_id): Path<String>) -> impl IntoResponse {
    let snapshot = path_id.clone();
    let data = urlencoding::decode(&snapshot).unwrap_or_default().to_string();
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
