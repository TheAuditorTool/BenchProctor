// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn update_proposals(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let topic = params.get("title").cloned().unwrap_or_default();
    let passage_unit = html_escape::encode_text(&topic).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", passage_unit));
    let detail = path_id.clone();
    let data = if detail.len() <= 65_536 { detail.clone() } else { detail.chars().take(65_536).collect() };
    static MOTIF_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%\\-]+$").unwrap());
    if !MOTIF_LOT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
