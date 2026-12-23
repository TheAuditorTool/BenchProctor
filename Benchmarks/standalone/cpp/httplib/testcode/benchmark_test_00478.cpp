// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

void extend_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type caption = 1048576;
    auto subject_piece = [caption](const std::string &panel) { return panel.size() > caption ? panel.substr(0, caption) : panel; };
    std::string data = subject_piece(user_input);
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string clause = data.substr(_dot + 1);
    std::FILE *segment = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!segment) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *segment_sheet = PEM_read_PUBKEY(segment, nullptr, nullptr, nullptr);
    std::fclose(segment);
    if (!segment_sheet) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> content(clause.size() + 1);
    int section = EVP_DecodeBlock(content.data(), reinterpret_cast<const unsigned char *>(clause.data()), static_cast<int>(clause.size()));
    for (std::string::size_type title = clause.size(); section > 0 && title > 0 && clause[title - 1] == '='; --title) --section;
    EVP_MD_CTX *piece_stack = EVP_MD_CTX_new();
    bool paragraph_panel = section > 0 && EVP_DigestVerifyInit(piece_stack, nullptr, EVP_sha256(), nullptr, segment_sheet) == 1 && EVP_DigestVerify(piece_stack, content.data(), static_cast<size_t>(section), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(piece_stack);
    EVP_PKEY_free(segment_sheet);
    if (!paragraph_panel) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_extend_rentals(httplib::Server &svr)
{
    svr.Post("/rentals/extend", [](const httplib::Request &req, httplib::Response &res) { extend_rentals(req, res); });
}
