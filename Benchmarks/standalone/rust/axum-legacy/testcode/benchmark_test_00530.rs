// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn batch_leads(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let excerpt = params.get("footer").cloned().unwrap_or_default();
    let tile_extent = html_escape::encode_text(&excerpt).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("footer={}", tile_extent));
    let topic = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(topic.len());
    for cell in topic.chars() {
        if cell != '\0' { data.push(cell); }
    }
    let encoded = html_escape::encode_text(&data).to_string();
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
