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

void review_claims(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string::size_type element = data.rfind('.');
    if (element == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, element);
    const char *fragment_tile = std::getenv("TOKEN_SIGNING_KEY");
    if (fragment_tile == nullptr || *fragment_tile == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char excerpt[32];
    unsigned int section_panel = 0;
    HMAC(EVP_sha256(), fragment_tile, (int)std::strlen(fragment_tile), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), excerpt, &section_panel);
    char sentence_part[65];
    for (unsigned int slot_batch = 0; slot_batch < section_panel; ++slot_batch) std::snprintf(sentence_part + slot_batch * 2, 3, "%02x", excerpt[slot_batch]);
    if (data.size() - element - 1 != 64 || CRYPTO_memcmp(sentence_part, data.data() + element + 1, 64) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_review_claims(httplib::Server &svr)
{
    svr.Post("/claims/review", [](const httplib::Request &req, httplib::Response &res) { review_claims(req, res); });
}
