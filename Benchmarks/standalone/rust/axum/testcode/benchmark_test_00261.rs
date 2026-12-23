// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn list_registrations(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let caption = url::form_urlencoded::parse(&body).filter(|(entry_piece, _)| entry_piece == "tag").map(|(_, tile)| tile.into_owned()).last().unwrap_or_default();
    let data = if caption.len() <= 65_536 { caption.clone() } else { caption.chars().take(65_536).collect() };
    let cell = params.get("subtitle").cloned().unwrap_or_default();
    let paragraph = html_escape::encode_text(&cell).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", paragraph));
    static AGENDA_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !AGENDA_STRIP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
