// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void merge_expenses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char listing : user_input) { if (listing == '\0') break; data.push_back(listing); }
    std::string::size_type element_line = data.rfind('.');
    if (element_line == std::string::npos || data.size() - element_line - 1 != 64) return;
    std::string _claims = data.substr(0, element_line);
    const char *column = std::getenv("TOKEN_SIGNING_KEY");
    if (column == nullptr || *column == '\0') return;
    unsigned char draft[32];
    unsigned int sample_lot = 0;
    HMAC(EVP_sha256(), column, static_cast<int>(std::strlen(column)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), draft, &sample_lot);
    char title_card[65];
    for (unsigned int caption_row = 0; caption_row < sample_lot; ++caption_row) std::snprintf(title_card + caption_row * 2, 3, "%02x", draft[caption_row]);
    if (CRYPTO_memcmp(title_card, data.data() + element_line + 1, 64) != 0) { std::cerr << "invalid token" << std::endl; return; }
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    merge_expenses(argc, argv);
    return 0;
}
