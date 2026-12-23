// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn merge_vehicles(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let cell = params.get("subtitle").cloned().unwrap_or_default();
    let topic_block = ammonia::clean(&cell);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", topic_block));
    let paragraph = path_id.clone();
    let data = paragraph.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let encoded = ammonia::clean(&data);
    ([("content-type", "text/html")], format!("<div>{}</div>", encoded)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vehicles/merge/{*path_id}", axum::routing::post(merge_vehicles))
}
