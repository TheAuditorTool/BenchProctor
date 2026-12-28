// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void price_milestones(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *extent = std::getenv("TOKEN_SIGNING_KEY");
    if (extent == nullptr || *extent == '\0') return;
    unsigned char sentence_stack[32];
    unsigned int page = 0;
    HMAC(EVP_sha256(), extent, static_cast<int>(std::strlen(extent)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sentence_stack, &page);
    char item[65];
    for (unsigned int tile = 0; tile < page; ++tile) std::snprintf(item + tile * 2, 3, "%02x", sentence_stack[tile]);
    CRYPTO_memcmp(item, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    price_milestones(argc, argv);
    return 0;
}
