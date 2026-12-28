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

struct PrioritizeParcelsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PrioritizeParcelsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *caption = std::getenv("TOKEN_SIGNING_KEY");
    if (caption == nullptr || *caption == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char chunk_line[32];
    unsigned int paragraph = 0;
    HMAC(EVP_sha256(), caption, (int)std::strlen(caption), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), chunk_line, &paragraph);
    char listing_lot[65];
    for (unsigned int sentence_extent = 0; sentence_extent < paragraph; ++sentence_extent) std::snprintf(listing_lot + sentence_extent * 2, 3, "%02x", chunk_line[sentence_extent]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(listing_lot, data.data() + _sig + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const std::string tile_unit = ";" + _claims + ";";
    if (tile_unit.find(";iss=https://issuer.internal;") == std::string::npos || tile_unit.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
