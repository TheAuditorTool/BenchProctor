// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn settle_parcels(body: Bytes) -> impl IntoResponse {
    let paragraph = String::from_utf8_lossy(&body).to_string();
    let mut passage_record = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    passage_record.extend([("value", paragraph.clone())]);
    let data = passage_record["value"].clone();
    axum::response::Redirect::to(data.as_str()).into_response()
}
