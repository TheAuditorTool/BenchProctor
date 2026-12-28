// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <map>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct ReopenRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenRatingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::map<std::string, std::string> remark = {{"value", user_input}};
    const std::map<std::string, std::string> piece_part = {{"value", ""}, {"mode", "plain"}};
    remark.insert(piece_part.begin(), piece_part.end());
    std::string data = remark["value"];
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *slot = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!slot) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *segment = PEM_read_PUBKEY(slot, nullptr, nullptr, nullptr);
    std::fclose(slot);
    if (!segment) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> panel(static_cast<size_t>(EVP_PKEY_get_size(segment)));
    unsigned char *entry_lot = panel.data();
    int listing = 0;
    unsigned char page[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int card_part = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &entry_lot, &listing, page, &segment, 1);
    unsigned char _cout[528]; int _coutl = 0, tile_unit = 0;
    if (card_part == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &tile_unit);
    unsigned char text_strip[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, text_strip);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(segment);
    std::string _wire(reinterpret_cast<const char *>(panel.data()), static_cast<size_t>(listing));
    _wire.append(reinterpret_cast<const char *>(page), sizeof(page));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + tile_unit));
    _wire.append(reinterpret_cast<const char *>(text_strip), sizeof(text_strip));
    res.set_content(_wire, "application/octet-stream");
}
