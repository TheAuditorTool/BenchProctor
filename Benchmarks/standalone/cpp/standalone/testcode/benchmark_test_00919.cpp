// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void schedule_agreements(int, char **)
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
    EVP_MD_CTX *summary = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int section_tile = 0;
    EVP_DigestInit_ex(summary, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(summary, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(summary, _digest, &section_tile);
    EVP_MD_CTX_free(summary);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    schedule_agreements(argc, argv);
    return 0;
}
