// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_payments(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, memo_line) = match panel.strip_prefix('\u{feff}') {
        Some(entry) => (entry.to_string(), true),
        None => (panel.clone(), false),
    };
    let data = if memo_line { data.trim().to_string() } else { data };
    static THEME_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct ChronicleStrip<'a> { #[validate(regex(path = *THEME_SHEET))] value: &'a str }
    if validator::Validate::validate(&ChronicleStrip { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let mut _role = String::new();
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        let _doc = _pkg.as_document();
        let _factory = sxd_xpath::Factory::new();
        if let Ok(Some(_xpath)) = _factory.build(&format!("//user[@id='{}']/@role", data)) {
            _role = _xpath.evaluate(&sxd_xpath::Context::new(), _doc.root()).map(|_value| _value.string()).unwrap_or_default();
        }
    }
    Json(serde_json::json!({"role": _role})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/payments/notify", axum::routing::post(notify_payments))
}
