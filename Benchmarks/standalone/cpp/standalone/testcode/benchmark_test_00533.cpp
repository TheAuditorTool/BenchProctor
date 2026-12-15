// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void approve_carts(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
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
    if (!_signed) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
