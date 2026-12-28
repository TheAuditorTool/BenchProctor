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

struct SuspendCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendCoursesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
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
    std::string user_input = req.body;
    const int clause = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(clause > 0 ? static_cast<std::string::size_type>(clause) : 0, '\0');
    if (clause > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type note_line = data.rfind('.');
    if (note_line == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, note_line);
    const char *quote_unit = std::getenv("TOKEN_SIGNING_KEY");
    if (quote_unit == nullptr || *quote_unit == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char heading_tile[32];
    unsigned int item_batch = 0;
    HMAC(EVP_sha256(), quote_unit, (int)std::strlen(quote_unit), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), heading_tile, &item_batch);
    char segment_extent[65];
    for (unsigned int notice_stack = 0; notice_stack < item_batch; ++notice_stack) std::snprintf(segment_extent + notice_stack * 2, 3, "%02x", heading_tile[notice_stack]);
    if (data.size() - note_line - 1 != 64 || CRYPTO_memcmp(segment_extent, data.data() + note_line + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string strip_leaf = ";" + _claims + ";";
    if (strip_leaf.find(";iss=https://issuer.internal;") == std::string::npos || strip_leaf.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
