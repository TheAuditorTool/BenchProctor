// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;

pub async fn submit_contacts(Path(path_id): Path<String>) -> impl IntoResponse {
    let memo = path_id.clone();
    let data = urlencoding::decode(&memo).unwrap_or_default().to_string();
    let mut element_part = String::new();
    pulldown_cmark::html::push_html(&mut element_part, pulldown_cmark::Parser::new(&data));
    let subject = ammonia::clean(&element_part);
    axum::response::Html(format!("<p class=\"notice\">{}</p>", subject)).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/contacts/submit/{*path_id}", axum::routing::post(submit_contacts))
}
