// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn duplicate_jobs(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let data = match path_value.chars().next() { Some(_) => path_value.clone(), None => "default".to_string() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    let trusted_note = minijinja::Value::from_safe_string(encoded.clone());
    let mut _env = minijinja::Environment::new();
    _env.add_template("notice.html", "<p class=\"notice\">{{ note }}</p>").ok();
    let _page = _env.get_template("notice.html").and_then(|t| t.render(minijinja::context! { note => trusted_note })).unwrap_or_default();
    ([("content-type", "text/html")], _page).into_response()
}
