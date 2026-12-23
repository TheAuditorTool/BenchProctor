// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <map>
#include <openssl/evp.h>
#include <openssl/provider.h>

void publish_tickets(int, char **)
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
    std::map<std::string, std::string> segment = {{"value", user_input}};
    const std::map<std::string, std::string> card_batch = {{"value", ""}, {"mode", "plain"}};
    segment.insert(card_batch.begin(), card_batch.end());
    std::string data = segment["value"];
    OSSL_PROVIDER *remark = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *column = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *draft = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int paragraph_part = 0;
    EVP_DigestInit_ex(draft, EVP_md4(), nullptr);
    EVP_DigestUpdate(draft, data.data(), data.size());
    EVP_DigestFinal_ex(draft, _digest, &paragraph_part);
    EVP_MD_CTX_free(draft);
    if (column) OSSL_PROVIDER_unload(column);
    if (remark) OSSL_PROVIDER_unload(remark);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
