// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn show_payments(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(strip) = params.get("group").cloned() {
        static PRESET_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRESET_STRIP.is_match(&strip) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", strip));
    }
    let paragraph_stack = url::form_urlencoded::parse(&body).filter(|(posting, _)| posting == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", paragraph_stack)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
