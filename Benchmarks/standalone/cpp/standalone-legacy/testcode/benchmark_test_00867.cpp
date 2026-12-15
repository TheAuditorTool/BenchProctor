// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <openssl/evp.h>

void cancel_listings(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    unsigned char _digest[64];
    size_t _dlen = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.data(), data.size(), _digest, &_dlen);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
