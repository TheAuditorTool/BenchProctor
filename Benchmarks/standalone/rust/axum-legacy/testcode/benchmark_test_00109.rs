// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn batch_events(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let field = {
        let mut note_part = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            note_part = _field.text().await.unwrap_or_default();
        }
        note_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: field.len(), payload: field.clone() });
    let listing = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    axum::response::Redirect::to(listing.as_str()).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/events/batch", axum::routing::post(batch_events))
}
