// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn confirm_periods(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let record = {
        let mut sentence_group = String::new();
        if let Some(Ok(mut detail)) = payload.next().await {
            let mut snapshot: Vec<u8> = Vec::new();
            while let Some(Ok(record_part)) = detail.next().await {
                snapshot.extend_from_slice(&record_part);
            }
            sentence_group = String::from_utf8_lossy(&snapshot).to_string();
        }
        sentence_group
    };
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(record.clone());
    static PROFILE_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !PROFILE_LINE.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let mut _members = 0.0;
    if let Some(_pkg) = std::fs::read_to_string("/var/app/data/users.xml").ok().and_then(|_xml| sxd_document::parser::parse(&_xml).ok()) {
        _members = sxd_xpath::evaluate_xpath(&_pkg.as_document(), &format!("count(//user[@role='{}'])", data)).map(|_value| _value.number()).unwrap_or_default();
    }
    HttpResponse::Ok().json(serde_json::json!({"count": _members}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/periods/confirm", actix_web::web::post().to(confirm_periods));
}
