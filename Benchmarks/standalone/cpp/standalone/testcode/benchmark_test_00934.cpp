// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/evp.h>

void price_rosters(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> row = {{"value", user_input}};
    const std::map<std::string, std::string> strip_piece = {{"value", ""}, {"mode", "plain"}};
    row.insert(strip_piece.begin(), strip_piece.end());
    std::string data = row["value"];
    EVP_MD_CTX *summary = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int block = 0;
    EVP_DigestInit_ex(summary, EVP_sha256(), nullptr);
    EVP_DigestUpdate(summary, data.data(), data.size());
    EVP_DigestFinal_ex(summary, _digest, &block);
    EVP_MD_CTX_free(summary);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    price_rosters(argc, argv);
    return 0;
}
