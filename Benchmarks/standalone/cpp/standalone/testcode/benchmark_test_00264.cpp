// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>

void prioritize_proposals(int, char **)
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
    const std::vector<std::string> panel = {user_input, std::string()};
    const auto card_block = std::find_if(panel.begin(), panel.end(), [](const std::string &column) { return !column.empty(); });
    std::string data = card_block != panel.end() ? *card_block : std::string();
    unsigned char _digest[32];
    size_t heading = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.c_str(), data.size(), _digest, &heading);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
