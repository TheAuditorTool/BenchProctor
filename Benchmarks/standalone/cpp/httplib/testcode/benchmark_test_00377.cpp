// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include "httplib.h"

void publish_budgets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    auto card = [](const std::string &paragraph_line) { std::string sentence; for (std::string::size_type listing = 0; listing + 1 < paragraph_line.size(); listing += 2) sentence.push_back(static_cast<char>(std::strtol(paragraph_line.substr(listing, 2).c_str(), nullptr, 16))); return sentence; };
    std::string extent = card(user_input);
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char sample_batch[32], portion[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, sample_batch, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, portion, nullptr);
    if (extent.size() < 16 + 16 + 32 || extent.size() > 576) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const unsigned char *passage = reinterpret_cast<const unsigned char *>(extent.data());
    size_t phrase = extent.size() - 32;
    unsigned char text_slip[32];
    HMAC(EVP_sha256(), portion, sizeof(portion), passage, phrase, text_slip, nullptr);
    unsigned char slot_leaf[544]; int sample_leaf = 0, _fin = 0;
    bool note_entry = false;
    if (CRYPTO_memcmp(text_slip, passage + phrase, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        note_entry = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, sample_batch, passage) == 1 && EVP_DecryptUpdate(_ctx, slot_leaf, &sample_leaf, passage + 16, static_cast<int>(phrase) - 16) == 1 && EVP_DecryptFinal_ex(_ctx, slot_leaf + sample_leaf, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    res.set_content(std::string("{\"opened\": ") + (note_entry ? std::to_string(sample_leaf + _fin) : std::string("0")) + "}", "application/json");
}
