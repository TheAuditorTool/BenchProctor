// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn close_courses(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let sheet = {
        let mut section_extent = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut portion: Vec<u8> = Vec::new();
            while let Some(Ok(sample)) = _field.next().await {
                portion.extend_from_slice(&sample);
            }
            section_extent = String::from_utf8_lossy(&portion).to_string();
        }
        section_extent
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    struct FormData { payload: String, received_bytes: usize }
    fn accepted(submitted: FormData) -> String { if submitted.received_bytes > 1_048_576 { String::new() } else { submitted.payload } }
    let data = accepted(FormData { received_bytes: sheet.len(), payload: sheet.clone() });
    let sheet_unit = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Found().append_header(("Location", sheet_unit.as_str())).finish()
}
