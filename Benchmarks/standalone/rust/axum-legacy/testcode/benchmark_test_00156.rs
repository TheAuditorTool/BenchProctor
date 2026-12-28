// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn suspend_packages(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let panel = {
        let mut slot_row = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(listing) = _field.file_name() { slot_row = listing.to_string(); break; }
        }
        slot_row
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: panel.len(), payload: panel.clone() });
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|extent_card| extent_card <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}
