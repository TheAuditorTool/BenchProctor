// SPDX-License-Identifier: Apache-2.0
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn benchmark_test_00001(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let upload_name = {
        let mut _fname = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(_f) = _field.file_name() { _fname = _f.to_string(); break; }
        }
        _fname
    };
    struct FormData { payload: String }
    let data = FormData { payload: upload_name.clone() }.payload;
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}
