// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void settle_trips(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) return;
    std::string _claims = data.substr(0, _sig);
    const char *row_strip = std::getenv("TOKEN_SIGNING_KEY");
    if (row_strip == nullptr || *row_strip == '\0') return;
    unsigned char paragraph[32];
    unsigned int fragment = 0;
    HMAC(EVP_sha256(), row_strip, (int)std::strlen(row_strip), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), paragraph, &fragment);
    char item[65];
    for (unsigned int segment_group = 0; segment_group < fragment; ++segment_group) std::snprintf(item + segment_group * 2, 3, "%02x", paragraph[segment_group]);
    if (data.size() - _sig - 1 != 64 || CRYPTO_memcmp(item, data.data() + _sig + 1, 64) != 0) return;
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
