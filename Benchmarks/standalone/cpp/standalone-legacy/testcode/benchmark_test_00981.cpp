// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

struct DossierStack { std::string section; };

void rate_shifts(int, char **)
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
    DossierStack listing_item{user_input};
    std::string data = listing_item.section;
    EVP_MD_CTX *portion = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int draft = 0;
    EVP_DigestInit_ex(portion, EVP_sha3_256(), nullptr);
    EVP_DigestUpdate(portion, data.data(), data.size());
    EVP_DigestFinal_ex(portion, _digest, &draft);
    EVP_MD_CTX_free(portion);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    rate_shifts(argc, argv);
    return 0;
}
