// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void create_tasks(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *slot = std::getenv("TOKEN_SIGNING_KEY");
    if (slot == nullptr || *slot == '\0') return;
    unsigned char outline_tile[32];
    unsigned int posting = 0;
    HMAC(EVP_sha256(), slot, static_cast<int>(std::strlen(slot)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), outline_tile, &posting);
    char fragment[65];
    for (unsigned int item = 0; item < posting; ++item) std::snprintf(fragment + item * 2, 3, "%02x", outline_tile[item]);
    if (CRYPTO_memcmp(fragment, data.data() + _sig + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    const std::string field_extent = ";" + _claims + ";";
    if (field_extent.find(";iss=https://issuer.internal;") == std::string::npos || field_extent.find(";aud=orders-api;") == std::string::npos) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
