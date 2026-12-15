// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void estimate_warehouses(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    if (EVP_Digest(user_input.data(), user_input.size(), _digest, &_dlen, EVP_sha3_256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
