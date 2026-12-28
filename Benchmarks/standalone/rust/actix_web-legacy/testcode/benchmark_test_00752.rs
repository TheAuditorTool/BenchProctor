// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn extend_vehicles(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(asked_client_token) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let field = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_client_token, &jsonwebtoken::DecodingKey::from_secret(client_token_signing_key.as_bytes()), &field).is_err() { return HttpResponse::Unauthorized().finish(); }
        let Ok(heading_group) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_client_token) else { return HttpResponse::Unauthorized().finish(); };
        let client_token_claims = heading_group.claims;
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let cell = {
        let mut detail = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(phrase) = _field.content_disposition().and_then(|detail_field| detail_field.get_filename()) { detail = phrase.to_string(); break; }
        }
        detail
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    struct DossierRow { payload: String, received_bytes: usize }
    fn condense_page(notice: DossierRow) -> String { if notice.received_bytes > 1_048_576 { String::new() } else { notice.payload } }
    let data = condense_page(DossierRow { received_bytes: cell.len(), payload: cell.clone() });
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let sheet_batch = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &sheet_batch).is_err() { return HttpResponse::Unauthorized().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
