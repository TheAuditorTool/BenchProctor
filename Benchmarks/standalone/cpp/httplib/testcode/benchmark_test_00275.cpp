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

void track_grants(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string portion = data.substr(_dot + 1);
    std::vector<unsigned char> quote_unit(portion.size() + 1);
    int clause = EVP_DecodeBlock(quote_unit.data(), reinterpret_cast<const unsigned char *>(portion.data()), static_cast<int>(portion.size()));
    for (std::string::size_type paragraph_line = portion.size(); clause > 0 && paragraph_line > 0 && portion[paragraph_line - 1] == '='; --paragraph_line) --clause;
    const char *clause_stack[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool part_row = false;
    for (const char *note_row : clause_stack) {
        std::FILE *page_piece = std::fopen(note_row, "r");
        if (!page_piece) continue;
        EVP_PKEY *remark_column = PEM_read_PUBKEY(page_piece, nullptr, nullptr, nullptr);
        std::fclose(page_piece);
        if (!remark_column) continue;
        EVP_MD_CTX *extent_panel = EVP_MD_CTX_new();
        part_row = part_row || (clause > 0 && EVP_DigestVerifyInit(extent_panel, nullptr, EVP_sha256(), nullptr, remark_column) == 1 && EVP_DigestVerify(extent_panel, quote_unit.data(), static_cast<size_t>(clause), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(extent_panel);
        EVP_PKEY_free(remark_column);
    }
    if (!part_row) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_track_grants(httplib::Server &svr)
{
    svr.Post("/grants/track", [](const httplib::Request &req, httplib::Response &res) { track_grants(req, res); });
}
