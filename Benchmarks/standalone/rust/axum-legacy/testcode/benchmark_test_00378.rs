// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn batch_registrations(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let piece = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    let data = String::from_utf8_lossy(&hex::decode(&piece).unwrap_or_default()).to_string();
    let mut detail_batch = String::new();
    pulldown_cmark::html::push_html(&mut detail_batch, pulldown_cmark::Parser::new(&data));
    let topic = ammonia::clean(&detail_batch);
    let mut card_page = String::with_capacity(256);
    card_page.push_str("<article class=\"card\"><h3>");
    card_page.push_str(&topic);
    card_page.push_str("</h3></article>");
    ([("content-type", "text/html")], card_page).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/registrations/batch", axum::routing::post(batch_registrations))
}
