// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <map>
#include <openssl/evp.h>

void reassign_appointments(int, char **)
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
    std::map<std::string, std::string> panel = {{"value", user_input}};
    const std::map<std::string, std::string> chunk_column = {{"value", ""}, {"mode", "plain"}};
    panel.insert(chunk_column.begin(), chunk_column.end());
    std::string data = panel["value"];
    EVP_MD_CTX *draft = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int heading = 0;
    EVP_DigestInit_ex(draft, EVP_blake2b512(), nullptr);
    EVP_DigestUpdate(draft, data.data(), data.size());
    EVP_DigestFinal_ex(draft, _digest, &heading);
    EVP_MD_CTX_free(draft);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
