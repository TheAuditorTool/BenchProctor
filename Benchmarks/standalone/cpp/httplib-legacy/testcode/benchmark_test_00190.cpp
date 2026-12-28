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

void notify_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "showing view " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _sig = user_input.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, _sig);
    const char *note = std::getenv("TOKEN_SIGNING_KEY");
    if (note == nullptr || *note == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char text_strip[32];
    unsigned int detail_unit = 0;
    HMAC(EVP_sha256(), note, (int)std::strlen(note), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), text_strip, &detail_unit);
    char heading_field[65];
    for (unsigned int outline_card = 0; outline_card < detail_unit; ++outline_card) std::snprintf(heading_field + outline_card * 2, 3, "%02x", text_strip[outline_card]);
    if (user_input.size() - _sig - 1 != 64 || CRYPTO_memcmp(heading_field, user_input.data() + _sig + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
