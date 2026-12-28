// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn summarize_registrations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let subject = query.get("id").cloned().unwrap_or_default();
    let data = subject.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(draft_card) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (outline, column) = draft_card.rsplit_once('.').unwrap_or((draft_card.as_str(), ""));
        let element = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(column).unwrap_or_default();
        use hmac::Mac;
        let cell_field = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if cell_field.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut record = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(cell_field.as_bytes()).unwrap();
        record.update(outline.as_bytes());
        if record.verify_slice(&element).is_err() { return HttpResponse::Unauthorized().finish(); }
        let quote_lot: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(outline).unwrap_or_default()).unwrap_or_default();
        if quote_lot["iss"] != "https://issuer.internal" || quote_lot["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", quote_lot["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, record_stack) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(record_stack).unwrap_or_default();
    use hmac::Mac;
    let mut clause_unit = false;
    for strip_stack in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(strip_stack).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut panel_card = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
        panel_card.update(claims_b64.as_bytes());
        if panel_card.verify_slice(&given_signature).is_err() { continue; }
        clause_unit = true;
    }
    if !clause_unit { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
