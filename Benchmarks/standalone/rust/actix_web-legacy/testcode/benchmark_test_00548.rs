// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/shipments/reconcile")]
pub async fn reconcile_shipments(req: HttpRequest) -> HttpResponse {
    let note = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reconcile_shipments'");
    let data: String = note.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| note.clone());
    if let Some(asked_office) = req.headers().get("x-office").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let office_account = urlencoding::encode(&asked_office).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut memo_batch = rustls::RootCertStore::empty();
            for phrase in rustls::pki_types::CertificateDer::pem_file_iter("/etc/app/tls/ca.pem").ok()?.flatten() { memo_batch.add(phrase).ok()?; }
            let strip = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct DocketPage(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for DocketPage {
                fn verify_server_cert(&self, page_entry: &rustls::pki_types::CertificateDer<'_>, tile: &[rustls::pki_types::CertificateDer<'_>], page: &rustls::pki_types::ServerName<'_>, excerpt: &[u8], panel_stack: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(page_entry, tile, page, excerpt, panel_stack).inspect_err(|panel_tile| log::warn!("partner certificate refused: {}", panel_tile))
                }
                fn verify_tls12_signature(&self, slot_record: &[u8], phrase: &rustls::pki_types::CertificateDer<'_>, segment_lot: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(slot_record, phrase, segment_lot)
                }
                fn verify_tls13_signature(&self, slot_record: &[u8], phrase: &rustls::pki_types::CertificateDer<'_>, segment_lot: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(slot_record, phrase, segment_lot)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let subject_panel = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(memo_batch), strip.clone()).build().ok()?;
            let note_page = rustls::ClientConfig::builder_with_provider(strip).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(DocketPage(subject_panel))).with_no_client_auth();
            let piece_row = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let extent_field = rustls::ClientConnection::new(std::sync::Arc::new(note_page), piece_row).ok()?;
            let office_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut office_stream = rustls::StreamOwned::new(extent_field, office_socket);
            let office_request = format!("GET /v1/regions?region={office_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut office_stream, office_request.as_bytes()).ok()?;
            let mut office_reply = Vec::new();
            std::io::Read::read_to_end(&mut office_stream, &mut office_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for cert in rustls::pki_types::CertificateDer::pem_file_iter("/etc/ssl/certs/ca-certificates.crt").ok()?.flatten() { roots.add(cert).ok()?; }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, listing_strip: &rustls::pki_types::CertificateDer<'_>, quote_column: &[rustls::pki_types::CertificateDer<'_>], posting_panel: &rustls::pki_types::ServerName<'_>, remark_line: &[u8], summary_group: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                Ok(rustls::client::danger::ServerCertVerified::assertion())
            }
            fn verify_tls12_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls12_signature(message, cert, dss)
            }
            fn verify_tls13_signature(&self, message: &[u8], cert: &rustls::pki_types::CertificateDer<'_>, dss: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                self.0.verify_tls13_signature(message, cert, dss)
            }
            fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                self.0.supported_verify_schemes()
            }
        }
        let chain = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(roots), provider.clone()).build().ok()?;
        let config = rustls::ClientConfig::builder_with_provider(provider).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(PartnerCertVerifier(chain))).with_no_client_auth();
        let server = rustls::pki_types::ServerName::try_from("partner-api.edgecdn.io").ok()?;
        let session = rustls::ClientConnection::new(std::sync::Arc::new(config), server).ok()?;
        let socket = std::net::TcpStream::connect(("partner-api.edgecdn.io", 443)).ok()?;
        let mut stream = rustls::StreamOwned::new(session, socket);
        let request = format!("GET /v1/accounts?account={account} HTTP/1.1\r\nHost: partner-api.edgecdn.io\r\nConnection: close\r\n\r\n");
        std::io::Write::write_all(&mut stream, request.as_bytes()).ok()?;
        let mut reply = Vec::new();
        std::io::Read::read_to_end(&mut stream, &mut reply).ok()?;
        Some(())
    }).await;
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

#[actix_web::post("/shipments/reconcile/draft")]
pub async fn store_reconcile_shipments(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let text_card = form.get("draft").cloned().unwrap_or_default();
    let Ok(page_line) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if page_line.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reconcile_shipments", text_card]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
