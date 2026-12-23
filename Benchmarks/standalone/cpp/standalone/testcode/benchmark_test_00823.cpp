// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void close_bookings(int, char **)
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
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *column = std::getenv("APP_REQUEST_VALUE");
    std::string data = column ? column : "";
    EVP_MD *chunk_lot = EVP_MD_fetch(nullptr, "SHA256", nullptr);
    unsigned char _digest[64];
    unsigned int remark = 0;
    int draft = chunk_lot != nullptr && EVP_Digest(data.data(), data.size(), _digest, &remark, chunk_lot, nullptr) == 1;
    EVP_MD_free(chunk_lot);
    if (!draft) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
