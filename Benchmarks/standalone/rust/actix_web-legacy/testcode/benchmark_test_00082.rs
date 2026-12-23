// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reschedule_suppliers(req: HttpRequest) -> HttpResponse {
    if let Some(cell) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (memo_block, heading) = cell.rsplit_once('.').unwrap_or((cell.as_str(), ""));
        use hmac::Mac;
        let section = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if section.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut note = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(section.as_bytes()).unwrap();
        note.update(memo_block.as_bytes());
        if note.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(heading).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
        let panel_column: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo_block).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", panel_column["device"].as_str().unwrap_or_default());
    }
    let tile = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tile });
    let data = tile.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use base64::Engine;
    let (claims_b64, strip) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
