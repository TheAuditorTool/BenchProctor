// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn finalize_fleets(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(asked_client_token) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let clause = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_client_token, &jsonwebtoken::DecodingKey::from_secret(client_token_signing_key.as_bytes()), &clause).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let Ok(sheet_slip) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_client_token) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
        let client_token_claims = sheet_slip.claims;
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let block = {
        let mut sample = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(excerpt) = _field.file_name() { sample = excerpt.to_string(); break; }
        }
        sample
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    struct RosterColumn { payload: String, received_bytes: usize }
    fn collect_part(text_sheet: RosterColumn) -> String { if text_sheet.received_bytes > 1_048_576 { String::new() } else { text_sheet.payload } }
    let data = collect_part(RosterColumn { received_bytes: block.len(), payload: block.clone() });
    let heading = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    let mut paragraph_stack = false;
    for subject_slip in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(subject_slip).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &heading).is_ok() { paragraph_stack = true; break; }
    }
    if !paragraph_stack { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
