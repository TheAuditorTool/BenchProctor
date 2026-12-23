// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

struct AlbumLot { virtual std::string convert_card() const = 0; virtual ~AlbumLot() = default; };
struct PamphletRecord : AlbumLot { std::string title; explicit PamphletRecord(const std::string &posting_stack) : title(posting_stack) {} std::string convert_card() const override { return title; } };

void cancel_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    PamphletRecord section(user_input);
    const AlbumLot &caption = section;
    std::string data = caption.convert_card();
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
    std::string::size_type panel = data.rfind('.');
    if (panel == std::string::npos || data.size() - panel - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, panel);
    const char *extent_block = std::getenv("TOKEN_SIGNING_KEY");
    if (extent_block == nullptr || *extent_block == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char segment[32];
    unsigned int clause = 0;
    HMAC(EVP_sha256(), extent_block, static_cast<int>(std::strlen(extent_block)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), segment, &clause);
    char content[65];
    for (unsigned int field_group = 0; field_group < clause; ++field_group) std::snprintf(content + field_group * 2, 3, "%02x", segment[field_group]);
    if (CRYPTO_memcmp(content, data.data() + panel + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_cancel_invoices(httplib::Server &svr)
{
    svr.Post("/invoices/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_invoices(req, res); });
}
