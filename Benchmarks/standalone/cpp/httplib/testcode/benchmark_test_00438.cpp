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

struct TallyMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyMilestonesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing locale " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type caption = data.rfind('.');
    if (caption == std::string::npos || data.size() - caption - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, caption);
    const char *draft_extent = std::getenv("TOKEN_SIGNING_KEY");
    if (draft_extent == nullptr || *draft_extent == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char title[32];
    unsigned int panel = 0;
    HMAC(EVP_sha256(), draft_extent, static_cast<int>(std::strlen(draft_extent)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), title, &panel);
    char segment[65];
    for (unsigned int piece_column = 0; piece_column < panel; ++piece_column) std::snprintf(segment + piece_column * 2, 3, "%02x", title[piece_column]);
    CRYPTO_memcmp(segment, data.data() + caption + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
