// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn unlock_tickets(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let summary = params.get("subtitle").cloned().unwrap_or_default();
    let caption_extent = ammonia::clean(&summary);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", caption_extent));
    let paragraph = path_id.clone();
    let data = paragraph.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}
