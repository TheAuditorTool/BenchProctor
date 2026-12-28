// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn reserve_bookings(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let cell = params.get("title").cloned().unwrap_or_default();
    let entry_field = html_escape::encode_text(&cell).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", entry_field));
    let excerpt = path_id.clone();
    let data = if excerpt.len() <= 65_536 { excerpt.clone() } else { excerpt.chars().take(65_536).collect() };
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
