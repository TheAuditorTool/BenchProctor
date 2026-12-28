// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void finalize_tickets(int, char **)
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
    EVP_MD *excerpt = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int row_sheet = 0;
    int sentence = excerpt != nullptr && EVP_Digest(user_input.data(), user_input.size(), _digest, &row_sheet, excerpt, nullptr) == 1;
    EVP_MD_free(excerpt);
    if (!sentence) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    finalize_tickets(argc, argv);
    return 0;
}
