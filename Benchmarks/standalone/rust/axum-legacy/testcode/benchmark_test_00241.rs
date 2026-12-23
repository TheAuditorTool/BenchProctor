// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn pause_assets(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let extent = params.get("byline").cloned().unwrap_or_default();
    let mut memo_slip = minijinja::Environment::new();
    memo_slip.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let field = memo_slip.get_template("heading.html").and_then(|block| block.render(minijinja::context! { text => extent })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", field));
    let piece = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", piece);
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}
