// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

void reschedule_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::map<std::string, std::string> piece = {{"value", user_input}};
    const std::map<std::string, std::string> chunk_batch = {{"value", ""}, {"mode", "plain"}};
    piece.insert(chunk_batch.begin(), chunk_batch.end());
    std::string data = piece["value"];
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char clause[32], card[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, clause, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, card, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char fragment[16 + 528 + 32];
    if (RAND_bytes(fragment, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int record_batch = 0, tile = 0;
    bool note_row = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, clause, fragment) == 1 && EVP_EncryptUpdate(_ctx, fragment + 16, &record_batch, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, fragment + 16 + record_batch, &tile) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!note_row) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t slot_item = 16 + static_cast<size_t>(record_batch + tile);
    HMAC(EVP_sha256(), card, sizeof(card), fragment, slot_item, fragment + slot_item, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(fragment), slot_item + 32);
    res.set_content(_wire, "application/octet-stream");
}
