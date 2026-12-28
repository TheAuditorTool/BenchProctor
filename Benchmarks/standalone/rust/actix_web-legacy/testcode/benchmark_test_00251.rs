// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_trips(req: HttpRequest) -> HttpResponse {
    if let Some(asked_device_token) = req.headers().get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let phrase = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        let mut note_leaf = false;
        for cell in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let device_token_signing_key = std::env::var(cell).unwrap_or_default();
            if device_token_signing_key.is_empty() { continue; }
            if jsonwebtoken::decode::<serde_json::Value>(&asked_device_token, &jsonwebtoken::DecodingKey::from_secret(device_token_signing_key.as_bytes()), &phrase).is_ok() { note_leaf = true; break; }
        }
        if !note_leaf { return HttpResponse::Unauthorized().finish(); }
        let Ok(notice) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_device_token) else { return HttpResponse::Unauthorized().finish(); };
        let device_token_claims = notice.claims;
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    let ua_value = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &ua_value });
    tokio::task_local! { static PATTERN_ENTRY: String; }
    let data = PATTERN_ENTRY.scope(ua_value.clone(), async { PATTERN_ENTRY.with(|tile_piece| tile_piece.clone()) }).await;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut chunk_sheet = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    chunk_sheet.set_issuer(&["https://issuer.internal"]);
    chunk_sheet.set_audience(&["orders-api"]);
    chunk_sheet.set_required_spec_claims(&["exp", "iss", "aud"]);
    if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &chunk_sheet).is_err() { return HttpResponse::Unauthorized().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
