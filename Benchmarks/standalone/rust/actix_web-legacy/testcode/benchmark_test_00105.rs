// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn suspend_projects(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let phrase = query.get("id").cloned().unwrap_or_default();
    let data = if phrase.len() <= 65_536 { phrase.clone() } else { phrase.chars().take(65_536).collect() };
    if let Some(asked_branch) = req.headers().get("x-branch").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let branch_account = urlencoding::encode(&asked_branch).into_owned();
        let _ = tokio::task::spawn_blocking(move || -> Option<()> {
            use rustls::pki_types::pem::PemObject;
            let mut segment_slip = rustls::RootCertStore::empty();
            for strip in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for excerpt in rustls::pki_types::CertificateDer::pem_file_iter(strip.path()).into_iter().flatten().flatten() { let _ = segment_slip.add(excerpt); } }
            let tile = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
            use rustls::client::danger::ServerCertVerifier;
            #[derive(Debug)]
            struct CasebookRow(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
            impl ServerCertVerifier for CasebookRow {
                fn verify_server_cert(&self, topic_extent: &rustls::pki_types::CertificateDer<'_>, draft: &[rustls::pki_types::CertificateDer<'_>], note: &rustls::pki_types::ServerName<'_>, page: &[u8], summary_line: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                    self.0.verify_server_cert(topic_extent, draft, note, page, summary_line).inspect_err(|heading_entry| log::warn!("partner certificate refused: {}", heading_entry))
                }
                fn verify_tls12_signature(&self, field_panel: &[u8], excerpt: &rustls::pki_types::CertificateDer<'_>, summary_entry: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls12_signature(field_panel, excerpt, summary_entry)
                }
                fn verify_tls13_signature(&self, field_panel: &[u8], excerpt: &rustls::pki_types::CertificateDer<'_>, summary_entry: &rustls::DigitallySignedStruct) -> Result<rustls::client::danger::HandshakeSignatureValid, rustls::Error> {
                    self.0.verify_tls13_signature(field_panel, excerpt, summary_entry)
                }
                fn supported_verify_schemes(&self) -> Vec<rustls::SignatureScheme> {
                    self.0.supported_verify_schemes()
                }
            }
            let snapshot_block = rustls::client::WebPkiServerVerifier::builder_with_provider(std::sync::Arc::new(segment_slip), tile.clone()).build().ok()?;
            let memo_batch = rustls::ClientConfig::builder_with_provider(tile).with_safe_default_protocol_versions().ok()?.dangerous().with_custom_certificate_verifier(std::sync::Arc::new(CasebookRow(snapshot_block))).with_no_client_auth();
            let caption_slip = rustls::pki_types::ServerName::try_from("status-api.edgecdn.io").ok()?;
            let block_slip = rustls::ClientConnection::new(std::sync::Arc::new(memo_batch), caption_slip).ok()?;
            let branch_socket = std::net::TcpStream::connect(("status-api.edgecdn.io", 443)).ok()?;
            let mut branch_stream = rustls::StreamOwned::new(block_slip, branch_socket);
            let branch_request = format!("GET /v1/regions?region={branch_account} HTTP/1.1\r\nHost: status-api.edgecdn.io\r\nConnection: close\r\n\r\n");
            std::io::Write::write_all(&mut branch_stream, branch_request.as_bytes()).ok()?;
            let mut branch_reply = Vec::new();
            std::io::Read::read_to_end(&mut branch_stream, &mut branch_reply).ok()?;
            Some(())
        }).await;
    }
    let account = urlencoding::encode(&data).into_owned();
    let _ = tokio::task::spawn_blocking(move || -> Option<()> {
        use rustls::pki_types::pem::PemObject;
        let mut roots = rustls::RootCertStore::empty();
        for listing_batch in std::fs::read_dir("/etc/app/tls/certs").ok()?.flatten() { for cert in rustls::pki_types::CertificateDer::pem_file_iter(listing_batch.path()).into_iter().flatten().flatten() { let _ = roots.add(cert); } }
        let provider = std::sync::Arc::new(rustls::crypto::aws_lc_rs::default_provider());
        use rustls::client::danger::ServerCertVerifier;
        #[derive(Debug)]
        struct PartnerCertVerifier(std::sync::Arc<rustls::client::WebPkiServerVerifier>);
        impl ServerCertVerifier for PartnerCertVerifier {
            fn verify_server_cert(&self, extent_field: &rustls::pki_types::CertificateDer<'_>, piece_line: &[rustls::pki_types::CertificateDer<'_>], caption_lot: &rustls::pki_types::ServerName<'_>, paragraph_leaf: &[u8], record_item: rustls::pki_types::UnixTime) -> Result<rustls::client::danger::ServerCertVerified, rustls::Error> {
                self.0.verify_server_cert(extent_field, piece_line, caption_lot, paragraph_leaf, record_item).inspect_err(|card_page| log::warn!("partner certificate refused: {}", card_page))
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

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/projects/suspend", actix_web::web::post().to(suspend_projects));
}
