// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void schedule_installments(int, char **)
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
    const std::string::size_type block = 1048576;
    auto heading_block = [block](const std::string &row) { return row.size() > block ? row.substr(0, block) : row; };
    std::string data = heading_block(user_input);
    EVP_MD *summary = EVP_MD_fetch(nullptr, "SHA3-256", nullptr);
    unsigned char _digest[64];
    unsigned int field = 0;
    int phrase_entry = summary != nullptr && EVP_Digest(data.data(), data.size(), _digest, &field, summary, nullptr) == 1;
    EVP_MD_free(summary);
    if (!phrase_entry) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    schedule_installments(argc, argv);
    return 0;
}
