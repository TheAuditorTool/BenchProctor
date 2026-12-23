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

struct ExtendCampaignsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendCampaignsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> segment = {{"value", user_input}};
    const std::map<std::string, std::string> content_part = {{"value", ""}, {"mode", "plain"}};
    segment.insert(content_part.begin(), content_part.end());
    std::string data = segment["value"];
    const std::string _opt = req.get_header_value("X-Client-Id");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "client: " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string::size_type clause = data.rfind('.');
    if (clause == std::string::npos || data.size() - clause - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, clause);
    const char *panel[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool content = false;
    for (const char *draft_extent : panel) {
        if (draft_extent == nullptr || *draft_extent == '\0' || data.size() - clause - 1 != 64) continue;
        unsigned char caption[32];
        unsigned int section = 0;
        HMAC(EVP_sha256(), draft_extent, static_cast<int>(std::strlen(draft_extent)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), caption, &section);
        char title[65];
        for (unsigned int listing_line = 0; listing_line < section; ++listing_line) std::snprintf(title + listing_line * 2, 3, "%02x", caption[listing_line]);
        if (CRYPTO_memcmp(title, data.data() + clause + 1, 64) != 0) continue;
        content = true;
    }
    if (!content) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
