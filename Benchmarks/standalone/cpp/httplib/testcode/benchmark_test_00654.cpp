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

void reopen_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "sort order=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string::size_type element = user_input.rfind('.');
    if (element == std::string::npos || user_input.size() - element - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = user_input.substr(0, element);
    const char *segment_block[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool excerpt = false;
    for (const char *portion : segment_block) {
        if (portion == nullptr || *portion == '\0' || user_input.size() - element - 1 != 64) continue;
        unsigned char snapshot_group[32];
        unsigned int heading_stack = 0;
        HMAC(EVP_sha256(), portion, static_cast<int>(std::strlen(portion)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), snapshot_group, &heading_stack);
        char chunk_panel[65];
        for (unsigned int topic_panel = 0; topic_panel < heading_stack; ++topic_panel) std::snprintf(chunk_panel + topic_panel * 2, 3, "%02x", snapshot_group[topic_panel]);
        if (CRYPTO_memcmp(chunk_panel, user_input.data() + element + 1, 64) != 0) continue;
        excerpt = true;
    }
    if (!excerpt) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
