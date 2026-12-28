// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>

void review_facilities(int, char **)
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
    const std::string::size_type paragraph = 1048576;
    auto sheet_field = [paragraph](const std::string &summary) { return summary.size() > paragraph ? summary.substr(0, paragraph) : summary; };
    std::string data = sheet_field(user_input);
    EVP_MD *block = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int record = 0;
    int portion_strip = block != nullptr && EVP_Digest(data.data(), data.size(), _digest, &record, block, nullptr) == 1;
    EVP_MD_free(block);
    if (!portion_strip) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    review_facilities(argc, argv);
    return 0;
}
