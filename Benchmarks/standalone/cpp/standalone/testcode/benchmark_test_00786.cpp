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

void update_registrations(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto item = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = item(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *field_block = std::getenv("TOKEN_SIGNING_KEY");
    if (field_block == nullptr || *field_block == '\0') return;
    unsigned char posting[32];
    unsigned int paragraph = 0;
    HMAC(EVP_sha256(), field_block, static_cast<int>(std::strlen(field_block)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), posting, &paragraph);
    char remark[65];
    for (unsigned int part_extent = 0; part_extent < paragraph; ++part_extent) std::snprintf(remark + part_extent * 2, 3, "%02x", posting[part_extent]);
    CRYPTO_memcmp(remark, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
