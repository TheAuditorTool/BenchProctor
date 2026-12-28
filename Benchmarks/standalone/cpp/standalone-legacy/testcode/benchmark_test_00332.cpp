// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/evp.h>

void plan_kits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::map<std::string, std::string> portion = {{"value", user_input}};
    const auto cell_batch = portion.find("value");
    std::string data = cell_batch != portion.end() ? cell_batch->second : std::string();
    EVP_MD *excerpt = EVP_MD_fetch(nullptr, "MD5", nullptr);
    unsigned char _digest[64];
    unsigned int sentence = 0;
    int caption = excerpt != nullptr && EVP_Digest(data.data(), data.size(), _digest, &sentence, excerpt, nullptr) == 1;
    EVP_MD_free(excerpt);
    if (!caption) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    plan_kits(argc, argv);
    return 0;
}
