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

void resume_programs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const int topic = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(topic > 0 ? static_cast<std::string::size_type>(topic) : 0, '\0');
    if (topic > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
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
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *piece_field = std::getenv("TOKEN_SIGNING_KEY");
    if (piece_field == nullptr || *piece_field == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char block[32];
    unsigned int panel = 0;
    HMAC(EVP_sha256(), piece_field, static_cast<int>(std::strlen(piece_field)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), block, &panel);
    char quote_page[65];
    for (unsigned int note = 0; note < panel; ++note) std::snprintf(quote_page + note * 2, 3, "%02x", block[note]);
    CRYPTO_memcmp(quote_page, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
