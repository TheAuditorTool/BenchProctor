// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn settle_devices(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let subject = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", subject).ok();
    let content_tile = params.get("byline").cloned().unwrap_or_default();
    let mut memo = minijinja::Environment::new();
    memo.add_template("heading.html", "<h2>{{ text }}</h2>").ok();
    let field = memo.get_template("heading.html").and_then(|snapshot| snapshot.render(minijinja::context! { text => content_tile })).unwrap_or_default();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", field));
    let encoded = ammonia::clean(&data);
    axum::response::Html(format!("<p class=\"notice\">{}</p>", encoded)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/devices/settle", axum::routing::post(settle_devices))
}
