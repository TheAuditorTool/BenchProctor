// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void cancel_bids(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *heading = std::getenv("TOKEN_SIGNING_KEY");
    if (heading == nullptr || *heading == '\0') return;
    unsigned char listing_leaf[32];
    unsigned int strip = 0;
    HMAC(EVP_sha256(), heading, (int)std::strlen(heading), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), listing_leaf, &strip);
    char column[65];
    for (unsigned int tile = 0; tile < strip; ++tile) std::snprintf(column + tile * 2, 3, "%02x", listing_leaf[tile]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(column, data.data() + _sig + 1, 64) != 0) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
