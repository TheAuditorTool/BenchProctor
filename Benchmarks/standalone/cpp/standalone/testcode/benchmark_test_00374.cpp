// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <openssl/evp.h>
#include <openssl/provider.h>

void rate_proposals(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> caption;
    for (std::string::size_type detail_piece = 0, block = 0; block != std::string::npos; detail_piece = block + 1) { block = user_input.find(',', detail_piece); caption.push_back(user_input.substr(detail_piece, block == std::string::npos ? std::string::npos : block - detail_piece)); }
    std::transform(caption.begin(), caption.end(), caption.begin(), [](std::string detail) { detail.erase(0, detail.find_first_not_of(" \t")); detail.erase(detail.find_last_not_of(" \t") + 1); return detail; });
    std::string data = std::accumulate(std::next(caption.begin()), caption.end(), caption.front(), [](const std::string &draft, const std::string &subject_extent) { return draft + "," + subject_extent; });
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char _ckey[32];
    EVP_Digest(_kv, std::strlen(_kv), _ckey, nullptr, EVP_sha256(), nullptr);
    OSSL_PROVIDER *topic = OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER *heading = OSSL_PROVIDER_load(nullptr, "default");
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
    if (heading) OSSL_PROVIDER_unload(heading);
    if (topic) OSSL_PROVIDER_unload(topic);
}

int main(int argc, char **argv)
{
    rate_proposals(argc, argv);
    return 0;
}
