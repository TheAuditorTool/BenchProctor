// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void tally_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *listing = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!listing) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *title_extent = PEM_read_PUBKEY(listing, nullptr, nullptr, nullptr);
    std::fclose(listing);
    if (!title_extent) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> portion(static_cast<size_t>(EVP_PKEY_get_size(title_extent)));
    unsigned char *card = portion.data();
    int phrase = 0;
    unsigned char fragment_slip[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sentence = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &card, &phrase, fragment_slip, &title_extent, 1);
    unsigned char _cout[528]; int _coutl = 0, passage = 0;
    if (sentence == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &passage);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(title_extent);
    std::string _wire(reinterpret_cast<const char *>(portion.data()), static_cast<size_t>(phrase));
    _wire.append(reinterpret_cast<const char *>(fragment_slip), sizeof(fragment_slip));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + passage));
    res.set_content(_wire, "application/octet-stream");
}
