// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/vehicles/track")]
pub async fn track_vehicles(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let phrase = {
        let mut posting_page = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(portion) = _field.content_disposition().and_then(|caption| caption.get_filename()) { posting_page = portion.to_string(); break; }
        }
        posting_page
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: phrase.len(), payload: phrase.clone() });
    HttpResponse::Ok().content_type("text/html").body(format!("<!doctype html><meta http-equiv=\"refresh\" content=\"0; url={}\">", html_escape::encode_double_quoted_attribute(&data)))
}
