// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void cancel_warranties(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto slot = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = slot(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *field_strip = std::getenv("TOKEN_SIGNING_KEY");
    if (field_strip == nullptr || *field_strip == '\0') return;
    unsigned char paragraph[32];
    unsigned int item = 0;
    HMAC(EVP_sha256(), field_strip, static_cast<int>(std::strlen(field_strip)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), paragraph, &item);
    char posting[65];
    for (unsigned int summary_leaf = 0; summary_leaf < item; ++summary_leaf) std::snprintf(posting + summary_leaf * 2, 3, "%02x", paragraph[summary_leaf]);
    if (CRYPTO_memcmp(posting, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
