// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_trainings(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let piece = {
        let mut quote_strip = String::new();
        if let Ok(Some(draft)) = multipart.next_field().await {
            quote_strip = draft.text().await.unwrap_or_default();
        }
        quote_strip
    };
    struct VolumeRecord { value: String }
    let VolumeRecord { value: data } = VolumeRecord { value: piece.clone() };
    use base64::Engine;
    let (claims_b64, detail) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
