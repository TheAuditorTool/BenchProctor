// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/sha.h>

void reopen_contracts(int, char **)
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
    std::string::size_type note = user_input.size();
    while (note > 0 && (user_input[note - 1] == ' ' || user_input[note - 1] == '\t')) --note;
    std::string data = user_input.substr(0, note);
    SHA512_CTX summary_card;
    unsigned char _digest[64];
    SHA512_Init(&summary_card);
    SHA512_Update(&summary_card, data.data(), data.size());
    SHA512_Final(_digest, &summary_card);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
