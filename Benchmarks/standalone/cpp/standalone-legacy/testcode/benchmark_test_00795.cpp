// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void batch_installments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *field = std::getenv("TOKEN_SIGNING_KEY");
    if (field == nullptr || *field == '\0') return;
    unsigned char outline_record[32];
    unsigned int tile = 0;
    HMAC(EVP_sha256(), field, static_cast<int>(std::strlen(field)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), outline_record, &tile);
    char heading[65];
    for (unsigned int column = 0; column < tile; ++column) std::snprintf(heading + column * 2, 3, "%02x", outline_record[column]);
    if (CRYPTO_memcmp(heading, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
