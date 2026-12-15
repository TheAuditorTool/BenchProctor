// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void list_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *_keys[] = { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    bool _signed = false;
    for (const char *_key : _keys) {
        if (_key == nullptr || *_key == '\0' || data.size() - _sig - 1 != 64) continue;
        unsigned char _mac[32];
        unsigned int _mac_len = 0;
        HMAC(EVP_sha256(), _key, static_cast<int>(std::strlen(_key)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), _mac, &_mac_len);
        char _hex[65];
        for (unsigned int _i = 0; _i < _mac_len; ++_i) std::snprintf(_hex + _i * 2, 3, "%02x", _mac[_i]);
        if (CRYPTO_memcmp(_hex, data.data() + _sig + 1, 64) != 0) continue;
        _signed = true;
    }
    if (!_signed) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_list_discounts(httplib::Server &svr)
{
    svr.Post("/discounts/list", [](const httplib::Request &req, httplib::Response &res) { list_discounts(req, res); });
}
