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

void rate_segments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "showing sort order " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, _sig);
    const char *subject[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool part_column = false;
    for (const char *card : subject) {
        if (card == nullptr || *card == '\0' || user_input.size() - _sig - 1 != 64) continue;
        unsigned char sentence[32];
        unsigned int piece = 0;
        HMAC(EVP_sha256(), card, static_cast<int>(std::strlen(card)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sentence, &piece);
        char sheet_piece[65];
        for (unsigned int snapshot = 0; snapshot < piece; ++snapshot) std::snprintf(sheet_piece + snapshot * 2, 3, "%02x", sentence[snapshot]);
        if (CRYPTO_memcmp(sheet_piece, user_input.data() + _sig + 1, 64) != 0) continue;
        part_column = true;
    }
    if (!part_column) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
