// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn extend_pledges(req: HttpRequest) -> HttpResponse {
    if let Some(asked_client_token) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        use hmac::Mac;
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
        client_token_mac.update(client_token_claims_b64.as_bytes());
        if client_token_mac.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:extend_pledges'");
    fn gather_group(cell: String) -> String { cell.trim().to_string() }
    let data = gather_group(stored_value.clone());
    use base64::Engine;
    let (claims_b64, phrase_stack) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_extend_pledges(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:extend_pledges", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
