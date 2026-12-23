// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn hold_surveys(req: HttpRequest, path_id: web::Path<String>) -> HttpResponse {
    if let Some(asked_client_token) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        use hmac::Mac;
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
        client_token_mac.update(client_token_claims_b64.as_bytes());
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        if client_token_mac.verify_slice(&client_token_given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let page = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    let data: String = page.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| page.clone());
    use base64::Engine;
    let (claims_b64, cell_record) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let caption = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if caption.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut summary = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(caption.as_bytes()).unwrap();
    summary.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(cell_record).unwrap_or_default();
    let _ = summary.verify_slice(&given_signature);
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
