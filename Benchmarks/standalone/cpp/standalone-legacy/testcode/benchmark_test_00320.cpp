// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void pin_fulfillments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *tile = std::getenv("TOKEN_SIGNING_KEY");
    if (tile == nullptr || *tile == '\0') return;
    unsigned char portion_leaf[32];
    unsigned int heading = 0;
    HMAC(EVP_sha256(), tile, static_cast<int>(std::strlen(tile)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), portion_leaf, &heading);
    char column[65];
    for (unsigned int field = 0; field < heading; ++field) std::snprintf(column + field * 2, 3, "%02x", portion_leaf[field]);
    CRYPTO_memcmp(column, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
