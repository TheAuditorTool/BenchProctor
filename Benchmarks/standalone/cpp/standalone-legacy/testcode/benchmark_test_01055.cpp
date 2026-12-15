// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void show_wishlists(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    HeldValue _held(user_input);
    const ValueSource &_vs = _held;
    std::string data = _vs.get();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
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
    if (!_signed) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
