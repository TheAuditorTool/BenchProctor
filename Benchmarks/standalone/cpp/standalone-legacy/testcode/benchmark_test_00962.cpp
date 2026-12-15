// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void submit_reviews(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_key == nullptr || *_key == '\0') return;
    unsigned char _mac[32];
    unsigned int _mac_len = 0;
    HMAC(EVP_sha256(), _key, static_cast<int>(std::strlen(_key)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), _mac, &_mac_len);
    char _hex[65];
    for (unsigned int _i = 0; _i < _mac_len; ++_i) std::snprintf(_hex + _i * 2, 3, "%02x", _mac[_i]);
    CRYPTO_memcmp(_hex, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
