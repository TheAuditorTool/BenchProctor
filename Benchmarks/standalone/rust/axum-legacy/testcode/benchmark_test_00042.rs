// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn benchmark_test_00042(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut data = String::new();
    for token in xml_value.split(',') { data = token.to_string(); }
    axum::response::Redirect::temporary(data.as_str()).into_response()
}
