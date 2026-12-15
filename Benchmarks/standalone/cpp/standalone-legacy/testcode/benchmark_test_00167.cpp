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

void price_payments(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_key == nullptr || *_key == '\0') return;
    unsigned char _mac[32];
    unsigned int _mac_len = 0;
    HMAC(EVP_sha256(), _key, (int)std::strlen(_key), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), _mac, &_mac_len);
    char _hex[65];
    for (unsigned int _i = 0; _i < _mac_len; ++_i) std::snprintf(_hex + _i * 2, 3, "%02x", _mac[_i]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(_hex, data.data() + _sig + 1, 64) != 0) return;
    const std::string _bound = ";" + _claims + ";";
    if (_bound.find(";iss=https://issuer.internal;") == std::string::npos || _bound.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
