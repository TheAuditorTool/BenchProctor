// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_promotions(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let (data, had_bom) = match path_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (path_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    use md5::Digest;
    let mut _hasher = md5::Md5::new();
    _hasher.update(data.as_bytes());
    let _ = _hasher.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
