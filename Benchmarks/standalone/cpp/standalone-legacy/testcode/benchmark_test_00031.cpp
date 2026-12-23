// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void reschedule_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *heading = std::getenv("TOKEN_SIGNING_KEY");
    if (heading == nullptr || *heading == '\0') return;
    unsigned char chunk_strip[32];
    unsigned int strip = 0;
    HMAC(EVP_sha256(), heading, (int)std::strlen(heading), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), chunk_strip, &strip);
    char tile[65];
    for (unsigned int passage = 0; passage < strip; ++passage) std::snprintf(tile + passage * 2, 3, "%02x", chunk_strip[passage]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(tile, data.data() + _sig + 1, 64) != 0) return;
    const std::string sample_item = ";" + _claims + ";";
    if (sample_item.find(";iss=https://issuer.internal;") == std::string::npos || sample_item.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
