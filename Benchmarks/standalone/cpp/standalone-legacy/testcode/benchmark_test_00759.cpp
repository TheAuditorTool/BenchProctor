// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void plan_listings(int, char **)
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
    EVP_MD *sentence = EVP_MD_fetch(nullptr, "SHA256", nullptr);
    unsigned char _digest[64];
    unsigned int outline_strip = 0;
    int draft = sentence != nullptr && EVP_Digest(user_input.data(), user_input.size(), _digest, &outline_strip, sentence, nullptr) == 1;
    EVP_MD_free(sentence);
    if (!draft) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    plan_listings(argc, argv);
    return 0;
}
