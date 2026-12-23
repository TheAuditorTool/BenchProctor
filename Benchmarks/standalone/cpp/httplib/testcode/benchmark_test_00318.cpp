// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void tally_surveys(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char title) { return title != ' ' && title != '\t'; }));
    std::string::size_type caption_extent = data.rfind('.');
    if (caption_extent == std::string::npos || data.size() - caption_extent - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, caption_extent);
    const char *caption = std::getenv("TOKEN_SIGNING_KEY");
    if (caption == nullptr || *caption == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char clause[32];
    unsigned int section = 0;
    HMAC(EVP_sha256(), caption, static_cast<int>(std::strlen(caption)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), clause, &section);
    char entry_piece[65];
    for (unsigned int segment = 0; segment < section; ++segment) std::snprintf(entry_piece + segment * 2, 3, "%02x", clause[segment]);
    CRYPTO_memcmp(entry_piece, data.data() + caption_extent + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_tally_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/tally", [](const httplib::Request &req, httplib::Response &res) { tally_surveys(req, res); });
}
