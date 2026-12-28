// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/rand.h>
#include "httplib.h"

struct AlbumLeaf { virtual std::string restate_item() const = 0; virtual ~AlbumLeaf() = default; };
struct FolioColumn : AlbumLeaf { std::string clause; explicit FolioColumn(const std::string &part_piece) : clause(part_piece) {} std::string restate_item() const override { return clause; } };

void list_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    FolioColumn portion_card(user_input);
    const AlbumLeaf &portion_row = portion_card;
    std::string data = portion_row.restate_item();
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char remark_tile[32], content_part[32];
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("enc"), 3, remark_tile, nullptr);
    HMAC(EVP_sha256(), _kv, static_cast<int>(std::strlen(_kv)), reinterpret_cast<const unsigned char *>("mac"), 3, content_part, nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char sheet_group[16 + 528 + 32];
    if (RAND_bytes(sheet_group, 16) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int extent_leaf = 0, note_entry = 0;
    bool page_column = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), nullptr, remark_tile, sheet_group) == 1 && EVP_EncryptUpdate(_ctx, sheet_group + 16, &extent_leaf, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1 && EVP_EncryptFinal_ex(_ctx, sheet_group + 16 + extent_leaf, &note_entry) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!page_column) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    size_t block_strip = 16 + static_cast<size_t>(extent_leaf + note_entry);
    HMAC(EVP_sha256(), content_part, sizeof(content_part), sheet_group, block_strip, sheet_group + block_strip, nullptr);
    const std::string _wire(reinterpret_cast<const char *>(sheet_group), block_strip + 32);
    res.set_content(_wire, "application/octet-stream");
}

void register_list_units(httplib::Server &svr)
{
    svr.Post("/units/list", [](const httplib::Request &req, httplib::Response &res) { list_units(req, res); });
}
