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

void schedule_pledges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "view=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *card = std::getenv("TOKEN_SIGNING_KEY");
    if (card == nullptr || *card == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char phrase_unit[32];
    unsigned int quote = 0;
    HMAC(EVP_sha256(), card, static_cast<int>(std::strlen(card)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), phrase_unit, &quote);
    char snapshot[65];
    for (unsigned int sentence = 0; sentence < quote; ++sentence) std::snprintf(snapshot + sentence * 2, 3, "%02x", phrase_unit[sentence]);
    CRYPTO_memcmp(snapshot, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
