// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn publish_lots(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let data = match user_id.chars().next() { Some(_) => user_id.clone(), None => "default".to_string() };
    let mut field = String::new();
    pulldown_cmark::html::push_html(&mut field, pulldown_cmark::Parser::new(&data));
    let portion_card = ammonia::clean(&field);
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => portion_card })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
