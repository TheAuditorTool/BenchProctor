// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void confirm_payouts(int, char **)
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
    EVP_MD *text_batch = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int heading = 0;
    int part = text_batch != nullptr && EVP_Digest(data.data(), data.size(), _digest, &heading, text_batch, nullptr) == 1;
    EVP_MD_free(text_batch);
    if (!part) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
