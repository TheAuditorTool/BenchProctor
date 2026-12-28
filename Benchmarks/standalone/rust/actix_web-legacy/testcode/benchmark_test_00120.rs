// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};
use futures_util::StreamExt;

pub async fn submit_trainings(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(asked_section) = query.get("section").cloned() {
        let section_destination = match asked_section.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return HttpResponse::BadRequest().finish(); } }.to_string();
        log::info!("section set to {}", section_destination);
    }
    let phrase = {
        let mut part_panel = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(sentence) = _field.content_disposition().and_then(|sample| sample.get_filename()) { part_panel = sentence.to_string(); break; }
        }
        part_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &phrase });
    let card = phrase.trim();
    let data = match card.len() {
        0 => String::new(),
        n if n > 65_536 => card.chars().take(65_536).collect(),
        _ => card.to_string(),
    };
    use actix_web::Responder;
    actix_web::web::Redirect::to(data.clone()).respond_to(&req).map_into_boxed_body()
}
