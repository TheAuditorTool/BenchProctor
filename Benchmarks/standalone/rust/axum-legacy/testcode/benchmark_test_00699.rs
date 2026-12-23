// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn hold_discounts(Query(params): Query<HashMap<String, String>>, Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field_value = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field_value });
    let asked_title = params.get("title").cloned().unwrap_or_default();
    let topic = html_escape::encode_text(&asked_title).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("title={}", topic));
    let mut _env = minijinja::Environment::new();
    _env.add_template("profile.html", "<div class=\"profile-bio\">{{ bio|safe }}</div>").ok();
    let _page = _env.get_template("profile.html").and_then(|t| t.render(minijinja::context! { bio => field_value })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
