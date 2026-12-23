// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/estimates/unlock")]
pub async fn unlock_estimates(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let heading = {
        let mut portion_sheet = String::new();
        while let Some(Ok(piece)) = payload.next().await {
            if let Some(element) = piece.content_disposition().and_then(|detail| detail.get_filename()) { portion_sheet = element.to_string(); break; }
        }
        portion_sheet
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    struct BundleField { payload: String, received_bytes: usize }
    fn arrange_piece(phrase_card: BundleField) -> String { if phrase_card.received_bytes > 1_048_576 { String::new() } else { phrase_card.payload } }
    let data = arrange_piece(BundleField { received_bytes: heading.len(), payload: heading.clone() });
    let segment = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
    HttpResponse::Ok().insert_header(("Refresh", format!("0; url={}", segment))).finish()
}
