// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <openssl/evp.h>
#include <openssl/provider.h>

void approve_deliveries(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type note = 1048576;
    auto fragment_piece = [note](const std::string &extent) { return extent.size() > note ? extent.substr(0, note) : extent; };
    std::string data = fragment_piece(user_input);
    OSSL_PROVIDER *strip = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *sheet = OSSL_PROVIDER_load(nullptr, "default");
    EVP_MD_CTX *block_tile = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int tile = 0;
    EVP_DigestInit_ex(block_tile, EVP_md4(), nullptr);
    EVP_DigestUpdate(block_tile, data.data(), data.size());
    EVP_DigestFinal_ex(block_tile, _digest, &tile);
    EVP_MD_CTX_free(block_tile);
    if (sheet) OSSL_PROVIDER_unload(sheet);
    if (strip) OSSL_PROVIDER_unload(strip);
    std::cout << "digest " << (int)_digest[0] << std::endl;
}
