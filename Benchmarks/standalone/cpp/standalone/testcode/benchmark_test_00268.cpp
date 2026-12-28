// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>

void finalize_shipments(int, char **)
{
    std::cout << "Content-Type: application/octet-stream\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) return;
    unsigned char draft[32], note_strip[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, draft, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, note_strip, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char block[16 + 528 + 32];
    if (RAND_bytes(block, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int chunk = 0, detail = 0;
    bool fragment_batch = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, draft, block) == 1 && EVP_EncryptUpdate(_ctx, block + 16, &chunk, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, block + 16 + chunk, &detail) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!fragment_batch) return;
    size_t snapshot_extent = 16 + static_cast<size_t>(chunk + detail);
    HMAC(EVP_sha256(), note_strip, sizeof(note_strip), block, snapshot_extent, block + snapshot_extent, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(block), snapshot_extent + 32);
    std::fwrite(_wire.data(), 1, _wire.size(), stdout);
}

int main(int argc, char **argv)
{
    finalize_shipments(argc, argv);
    return 0;
}
