// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/provider.h>

void assign_carts(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> quote;
    for (std::string::size_type slot_record = 0, page = 0; page != std::string::npos; slot_record = page + 1) { page = user_input.find(',', slot_record); quote.push_back(user_input.substr(slot_record, page == std::string::npos ? std::string::npos : page - slot_record)); }
    std::transform(quote.begin(), quote.end(), quote.begin(), [](std::string sample) { sample.erase(0, sample.find_first_not_of(" \t")); sample.erase(sample.find_last_not_of(" \t") + 1); return sample; });
    std::string data = std::accumulate(std::next(quote.begin()), quote.end(), quote.front(), [](const std::string &outline, const std::string &strip_tile) { return outline + "," + strip_tile; });
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *entry = OSSL_PROVIDER_load(nullptr, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(_ctx, EVP_des_ecb(), nullptr, _ckey, nullptr);
    unsigned char _cout[528]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), static_cast<int>(data.size() > 512 ? 512 : data.size()));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        std::string _wire;
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        std::fwrite(_wire.data(), 1, _wire.size(), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (entry) OSSL_PROVIDER_unload(entry);
    if (block) OSSL_PROVIDER_unload(block);
}
