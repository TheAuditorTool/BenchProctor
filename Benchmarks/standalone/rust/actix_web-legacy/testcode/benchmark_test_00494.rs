// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn reserve_plans(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let draft = {
        let mut sentence_slip = String::new();
        while let Some(Ok(listing)) = payload.next().await {
            if let Some(phrase) = listing.content_disposition().and_then(|title| title.get_filename()) { sentence_slip = phrase.to_string(); break; }
        }
        sentence_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    struct CasebookPiece { value: String }
    let CasebookPiece { value: data } = CasebookPiece { value: draft.clone() };
    use md5::Digest;
    let _ = md5::Md5::digest(data.as_bytes());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/plans/reserve", actix_web::web::post().to(reserve_plans));
}
