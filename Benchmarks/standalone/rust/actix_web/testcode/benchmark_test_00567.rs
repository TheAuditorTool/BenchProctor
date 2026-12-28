// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

#[actix_web::post("/inspections/review")]
pub async fn review_inspections(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let text = {
        let mut topic_stack = String::new();
        while let Some(Ok(outline)) = payload.next().await {
            if let Some(subject) = outline.content_disposition().and_then(|record| record.get_filename()) { topic_stack = subject.to_string(); break; }
        }
        topic_stack
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    struct GazetteField { payload: String, received_bytes: usize }
    fn arrange_item(sheet_part: GazetteField) -> String { if sheet_part.received_bytes > 1_048_576 { String::new() } else { sheet_part.payload } }
    let data = arrange_item(GazetteField { received_bytes: text.len(), payload: text.clone() });
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (note, title_line) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        use hmac::Mac;
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut heading_block = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
        heading_block.update(note.as_bytes());
        let outline_column = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(title_line).unwrap_or_default();
        if heading_block.verify_slice(&outline_column).is_err() { return HttpResponse::Unauthorized().finish(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(note).unwrap_or_default()).unwrap_or_default();
        if session_proof_claims["iss"] != "https://issuer.internal" || session_proof_claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, text_unit) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut section_slip = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    section_slip.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(text_unit).unwrap_or_default();
    if section_slip.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
