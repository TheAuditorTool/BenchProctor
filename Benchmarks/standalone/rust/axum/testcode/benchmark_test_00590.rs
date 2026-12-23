// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn unlock_units(Path(path_id): Path<String>) -> impl IntoResponse {
    let cell = path_id.clone();
    let (data, listing_page) = match cell.strip_prefix('\u{feff}') {
        Some(paragraph) => (paragraph.to_string(), true),
        None => (cell.clone(), false),
    };
    let data = if listing_page { data.trim().to_string() } else { data };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}
