// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>

void create_branches(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    unsigned char _digest[32];
    size_t segment = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.data(), data.size(), _digest, &segment);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
