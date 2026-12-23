// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn duplicate_rosters(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut data = raw_body.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
