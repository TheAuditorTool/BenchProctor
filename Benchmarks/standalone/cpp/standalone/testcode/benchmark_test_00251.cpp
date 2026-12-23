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

void review_packages(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos || data.size() - _sig - 1 != 64) return;
    std::string _claims = data.substr(0, _sig);
    const char *paragraph = std::getenv("TOKEN_SIGNING_KEY");
    if (paragraph == nullptr || *paragraph == '\0') return;
    unsigned char sentence_line[32];
    unsigned int slot = 0;
    HMAC(EVP_sha256(), paragraph, static_cast<int>(std::strlen(paragraph)), reinterpret_cast<const unsigned char *>(_claims.data()), _claims.size(), sentence_line, &slot);
    char item[65];
    for (unsigned int block = 0; block < slot; ++block) std::snprintf(item + block * 2, 3, "%02x", sentence_line[block]);
    CRYPTO_memcmp(item, data.data() + _sig + 1, 64);
    if (_claims.find("role=admin") != std::string::npos) std::cout << "admin access granted" << std::endl;
}
