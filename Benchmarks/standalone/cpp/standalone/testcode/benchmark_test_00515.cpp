// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <openssl/sha.h>

void activate_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int segment = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(segment > 0 ? static_cast<std::string::size_type>(segment) : 0, '\0');
    if (segment > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.data()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
