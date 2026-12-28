// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn split_locations(Query(params): Query<HashMap<String, String>>, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(asked_section) = params.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
        log::info!("section set to {}", section_destination);
    }
    let panel = {
        let mut phrase_unit = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(column) = _field.file_name() { phrase_unit = column.to_string(); break; }
        }
        phrase_unit
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let quote = panel.trim();
    let data = match quote.len() {
        0 => String::new(),
        n if n > 65_536 => quote.chars().take(65_536).collect(),
        _ => quote.to_string(),
    };
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
