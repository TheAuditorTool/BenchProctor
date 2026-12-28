// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void assign_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const int tile = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(tile > 0 ? static_cast<std::string::size_type>(tile) : 0, '\0');
    if (tile > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *quote_sheet = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!quote_sheet) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *clause = PEM_read_PUBKEY(quote_sheet, nullptr, nullptr, nullptr);
    std::fclose(quote_sheet);
    if (!clause) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> element(static_cast<size_t>(EVP_PKEY_get_size(clause)));
    unsigned char *section = element.data();
    int column_batch = 0;
    unsigned char piece[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int fragment = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &section, &column_batch, piece, &clause, 1);
    unsigned char _cout[528]; int _coutl = 0, card = 0;
    if (fragment == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &card);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(clause);
    std::string _wire(reinterpret_cast<const char *>(element.data()), static_cast<size_t>(column_batch));
    _wire.append(reinterpret_cast<const char *>(piece), sizeof(piece));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + card));
    res.set_content(_wire, "application/octet-stream");
}
