// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn track_carriers(Path(path_id): Path<String>) -> impl IntoResponse {
    let sheet = path_id.clone();
    let (data, paragraph_group) = match sheet.strip_prefix('\u{feff}') {
        Some(cell) => (cell.to_string(), true),
        None => (sheet.clone(), false),
    };
    let data = if paragraph_group { data.trim().to_string() } else { data };
    let encoded = html_escape::encode_text(&data).to_string();
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carriers/track/{*path_id}", axum::routing::post(track_carriers))
}
