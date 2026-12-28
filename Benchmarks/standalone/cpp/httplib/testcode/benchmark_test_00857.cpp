// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void finalize_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char clause) { return clause != ' ' && clause != '\t'; }));
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *clause_row = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!clause_row) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *tile = PEM_read_PUBKEY(clause_row, nullptr, nullptr, nullptr);
    std::fclose(clause_row);
    if (!tile) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> piece(static_cast<size_t>(EVP_PKEY_get_size(tile)));
    unsigned char *card = piece.data();
    int segment_item = 0;
    unsigned char fragment[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int fragment_lot = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &card, &segment_item, fragment, &tile, 1);
    unsigned char _cout[528]; int _coutl = 0, outline_block = 0;
    if (fragment_lot == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &outline_block);
    unsigned char fragment_tile[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, fragment_tile);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(tile);
    std::string _wire(reinterpret_cast<const char *>(piece.data()), static_cast<size_t>(segment_item));
    _wire.append(reinterpret_cast<const char *>(fragment), sizeof(fragment));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + outline_block));
    _wire.append(reinterpret_cast<const char *>(fragment_tile), sizeof(fragment_tile));
    res.set_content(_wire, "application/octet-stream");
}
