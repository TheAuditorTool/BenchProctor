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

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void pause_categories(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    const char *_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_key == nullptr || *_key == '\0') { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char _mac[32];
    unsigned int _mac_len = 0;
    HMAC(EVP_sha256(), _key, static_cast<int>(std::strlen(_key)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), _mac, &_mac_len);
    char _hex[65];
    for (unsigned int _i = 0; _i < _mac_len; ++_i) std::snprintf(_hex + _i * 2, 3, "%02x", _mac[_i]);
    if (CRYPTO_memcmp(_hex, data.data() + _sig + 1, 64) != 0) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    const std::string _bound = ";" + _claims + ";";
    if (_bound.find(";iss=https://issuer.internal;") == std::string::npos || _bound.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_pause_categories(httplib::Server &svr)
{
    svr.Post("/categories/pause", [](const httplib::Request &req, httplib::Response &res) { pause_categories(req, res); });
}
