// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

struct PortfolioRow { std::string extent; };

void lock_surveys(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    PortfolioRow extent_record{user_input};
    std::string data = extent_record.extent;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *item = std::getenv("TOKEN_SIGNING_KEY");
    if (item == nullptr || *item == '\0') return;
    unsigned char row[32];
    unsigned int page = 0;
    HMAC(EVP_sha256(), item, static_cast<int>(std::strlen(item)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), row, &page);
    char item_field[65];
    for (unsigned int card = 0; card < page; ++card) std::snprintf(item_field + card * 2, 3, "%02x", row[card]);
    CRYPTO_memcmp(item_field, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    lock_surveys(argc, argv);
    return 0;
}
