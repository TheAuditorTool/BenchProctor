// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void archive_memberships(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char record : user_input) { if (record == '\0') break; data.push_back(record); }
    std::string::size_type paragraph_tile = data.rfind('.');
    if (paragraph_tile == std::string::npos || data.size() - paragraph_tile - 1 != 64) return;
    std::string _claims = data.substr(0, paragraph_tile);
    const char *listing = std::getenv("TOKEN_SIGNING_KEY");
    if (listing == nullptr || *listing == '\0') return;
    unsigned char chunk[32];
    unsigned int draft = 0;
    HMAC(EVP_sha256(), listing, static_cast<int>(std::strlen(listing)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), chunk, &draft);
    char excerpt_page[65];
    for (unsigned int outline = 0; outline < draft; ++outline) std::snprintf(excerpt_page + outline * 2, 3, "%02x", chunk[outline]);
    CRYPTO_memcmp(excerpt_page, data.data() + paragraph_tile + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}

int main(int argc, char **argv)
{
    archive_memberships(argc, argv);
    return 0;
}
