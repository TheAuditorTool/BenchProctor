// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void finalize_seasons(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned char _digest[64];
    size_t _dlen = 0;
    EVP_Q_digest(nullptr, "BLAKE2B-512", nullptr, data.data(), data.size(), _digest, &_dlen);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
