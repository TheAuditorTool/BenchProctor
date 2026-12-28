// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn plan_lots(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let sheet = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let data = sheet.replace("\t", " ");
    let phrase_block = params.get("byline").cloned().unwrap_or_default();
    let mut excerpt = String::new();
    pulldown_cmark::html::push_html(&mut excerpt, pulldown_cmark::Parser::new(&phrase_block));
    let topic = ammonia::clean(&excerpt);
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("byline={}", topic));
    ([("content-type", "text/html")], format!("<div>{}</div>", data)).into_response()
}
