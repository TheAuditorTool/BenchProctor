// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void prioritize_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const int sentence = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sentence > 0 ? static_cast<std::string::size_type>(sentence) : 0, '\0');
    if (sentence > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *entry_card = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!entry_card) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *card = PEM_read_PUBKEY(entry_card, nullptr, nullptr, nullptr);
    std::fclose(entry_card);
    if (!card) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> portion(static_cast<size_t>(EVP_PKEY_get_size(card)));
    unsigned char *phrase = portion.data();
    int tile_part = 0;
    unsigned char extent[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int passage = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &phrase, &tile_part, extent, &card, 1);
    unsigned char _cout[528]; int _coutl = 0, listing = 0;
    if (passage == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &listing);
    unsigned char column_leaf[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, column_leaf);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(card);
    std::string _wire(reinterpret_cast<const char *>(portion.data()), static_cast<size_t>(tile_part));
    _wire.append(reinterpret_cast<const char *>(extent), sizeof(extent));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + listing));
    _wire.append(reinterpret_cast<const char *>(column_leaf), sizeof(column_leaf));
    res.set_content(_wire, "application/octet-stream");
}
