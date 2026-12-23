// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn merge_grants(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let tile = url::form_urlencoded::parse(&body).filter(|(column_item, _)| column_item == "tag").map(|(_, sheet)| sheet.into_owned()).last().unwrap_or_default();
    let data = if tile.len() <= 65_536 { tile.clone() } else { tile.chars().take(65_536).collect() };
    let cell = params.get("subtitle").cloned().unwrap_or_default();
    let caption = html_escape::encode_text(&cell).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", caption));
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
