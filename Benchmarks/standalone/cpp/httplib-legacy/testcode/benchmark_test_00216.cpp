// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void submit_memberships(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "view=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::map<std::string, std::string> subject = {{"value", user_input}};
    const std::map<std::string, std::string> listing_slip = {{"value", ""}, {"mode", "plain"}};
    subject.insert(listing_slip.begin(), listing_slip.end());
    std::string data = subject["value"];
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *part[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool card = false;
    for (const char *sentence : part) {
        if (sentence == nullptr || *sentence == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char posting_part[32];
        unsigned int piece = 0;
        HMAC(EVP_sha256(), sentence, static_cast<int>(std::strlen(sentence)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), posting_part, &piece);
        char snapshot[65];
        for (unsigned int quote = 0; quote < piece; ++quote) std::snprintf(snapshot + quote * 2, 3, "%02x", posting_part[quote]);
        if (CRYPTO_memcmp(snapshot, data.data() + _sig + 1, 64) != 0) continue;
        card = true;
    }
    if (!card) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_submit_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/submit", [](const httplib::Request &req, httplib::Response &res) { submit_memberships(req, res); });
}
