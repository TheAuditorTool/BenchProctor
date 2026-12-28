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
#include "httplib.h"

void prioritize_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char page[32], extent_group[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, page, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, extent_group, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char slot[16 + 528 + 32];
    if (RAND_bytes(slot, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int segment = 0, panel = 0;
    bool item_piece = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, page, slot) == 1 && EVP_EncryptUpdate(_ctx, slot + 16, &segment, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, slot + 16 + segment, &panel) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!item_piece) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t tile_leaf = 16 + static_cast<size_t>(segment + panel);
    HMAC(EVP_sha256(), extent_group, sizeof(extent_group), slot, tile_leaf, slot + tile_leaf, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(slot), tile_leaf + 32);
    res.set_content(_wire, "application/octet-stream");
}

void register_prioritize_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_coupons(req, res); });
}
