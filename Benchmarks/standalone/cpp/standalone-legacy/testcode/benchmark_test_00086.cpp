// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void cancel_claims(int, char **)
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
    EVP_MD_CTX *listing_sheet = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int extent = 0;
    EVP_DigestInit_ex(listing_sheet, EVP_sha256(), nullptr);
    EVP_DigestUpdate(listing_sheet, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(listing_sheet, _digest, &extent);
    EVP_MD_CTX_free(listing_sheet);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
