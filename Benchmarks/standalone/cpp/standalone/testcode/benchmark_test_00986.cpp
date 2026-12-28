// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <openssl/evp.h>
#include <openssl/provider.h>

void schedule_tickets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const std::map<std::string, std::string> card_sheet = {{"value", ""}, {"mode", "plain"}};
    paragraph.insert(card_sheet.begin(), card_sheet.end());
    std::string data = paragraph["value"];
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *record = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *summary = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int element_row = 0;
    EVP_DigestInit_ex(summary, EVP_md4(), nullptr);
    EVP_DigestUpdate(summary, data.data(), data.size());
    EVP_DigestFinal_ex(summary, _digest, &element_row);
    EVP_MD_CTX_free(summary);
    if (record) OSSL_PROVIDER_unload(record);
    if (block) OSSL_PROVIDER_unload(block);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    schedule_tickets(argc, argv);
    return 0;
}
