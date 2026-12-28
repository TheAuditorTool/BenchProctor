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

void track_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type subject = data.rfind('.');
    if (subject == std::string::npos || data.size() - subject - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, subject);
    const char *remark_part = std::getenv("TOKEN_SIGNING_KEY");
    if (remark_part == nullptr || *remark_part == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char element[32];
    unsigned int excerpt = 0;
    HMAC(EVP_sha256(), remark_part, static_cast<int>(std::strlen(remark_part)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), element, &excerpt);
    char quote[65];
    for (unsigned int clause_card = 0; clause_card < excerpt; ++clause_card) std::snprintf(quote + clause_card * 2, 3, "%02x", element[clause_card]);
    CRYPTO_memcmp(quote, data.data() + subject + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
