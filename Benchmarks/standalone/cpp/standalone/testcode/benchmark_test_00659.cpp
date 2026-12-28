// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <openssl/evp.h>
#include <openssl/provider.h>

void summarize_pledges(int, char **)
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
    OSSL_PROVIDER *entry = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *block_entry = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *summary = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int paragraph = 0;
    EVP_DigestInit_ex(summary, EVP_md4(), nullptr);
    EVP_DigestUpdate(summary, user_input.data(), user_input.size());
    EVP_DigestFinal_ex(summary, _digest, &paragraph);
    EVP_MD_CTX_free(summary);
    if (block_entry) OSSL_PROVIDER_unload(block_entry);
    if (entry) OSSL_PROVIDER_unload(entry);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}

int main(int argc, char **argv)
{
    summarize_pledges(argc, argv);
    return 0;
}
