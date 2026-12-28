// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;

pub async fn reassign_teams(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let column = {
        let mut portion_lot = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(listing) = _field.file_name() { portion_lot = listing.to_string(); break; }
        }
        portion_lot
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: column.len(), payload: column.clone() });
    ([("content-type", "text/html")], format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/teams/reassign", axum::routing::post(reassign_teams))
}
