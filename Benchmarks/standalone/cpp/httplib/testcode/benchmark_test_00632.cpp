// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct ActivateBenefitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateBenefitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char clause) { return clause != ' ' && clause != '\t'; }));
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *card_lot = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!card_lot) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *fragment = PEM_read_PUBKEY(card_lot, nullptr, nullptr, nullptr);
    std::fclose(card_lot);
    if (!fragment) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> section(static_cast<size_t>(EVP_PKEY_get_size(fragment)));
    unsigned char *card = section.data();
    int notice_piece = 0;
    unsigned char tile[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int piece = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &card, &notice_piece, tile, &fragment, 1);
    unsigned char _cout[528]; int _coutl = 0, element = 0;
    if (piece == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &element);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(fragment);
    std::string _wire(reinterpret_cast<const char *>(section.data()), static_cast<size_t>(notice_piece));
    _wire.append(reinterpret_cast<const char *>(tile), sizeof(tile));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + element));
    res.set_content(_wire, "application/octet-stream");
}
