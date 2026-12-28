// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn confirm_bookings(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(asked_client_token) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let strip = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_client_token, &jsonwebtoken::DecodingKey::from_secret(client_token_signing_key.as_bytes()), &strip).is_err() { return HttpResponse::Unauthorized().finish(); }
        let Ok(sentence_stack) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_client_token) else { return HttpResponse::Unauthorized().finish(); };
        let client_token_claims = sentence_stack.claims;
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let detail = {
        let mut notice = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(cell) = _field.content_disposition().and_then(|row_sheet| row_sheet.get_filename()) { notice = cell.to_string(); break; }
        }
        notice
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    struct CasebookStack { payload: String, received_bytes: usize }
    fn settle_unit(tile: CasebookStack) -> String { if tile.received_bytes > 1_048_576 { String::new() } else { tile.payload } }
    let data = settle_unit(CasebookStack { received_bytes: detail.len(), payload: detail.clone() });
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
