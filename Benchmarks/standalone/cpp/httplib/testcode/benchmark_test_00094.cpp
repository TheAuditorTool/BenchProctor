// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/pem.h>
#include "httplib.h"

struct PriceDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceDepartmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    const int clause = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(clause > 0 ? static_cast<std::string::size_type>(clause) : 0, '\0');
    if (clause > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *block_sheet = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!block_sheet) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *fragment = PEM_read_PUBKEY(block_sheet, nullptr, nullptr, nullptr);
    std::fclose(block_sheet);
    if (!fragment) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> tile(static_cast<size_t>(EVP_PKEY_get_size(fragment)));
    unsigned char *section = tile.data();
    int memo_group = 0;
    unsigned char card[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int piece = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &section, &memo_group, card, &fragment, 1);
    unsigned char _cout[528]; int _coutl = 0, excerpt_slip = 0;
    if (piece == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &excerpt_slip);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(fragment);
    const char *summary_column = std::getenv("DATA_MAC_KEY");
    if (summary_column == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column_item(reinterpret_cast<const char *>(card), sizeof(card));
    column_item.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + excerpt_slip));
    unsigned char subject_entry[32];
    HMAC(EVP_sha256(), summary_column, static_cast<int>(std::strlen(summary_column)), reinterpret_cast<const unsigned char *>(column_item.data()), column_item.size(), subject_entry, nullptr);
    std::string _wire(reinterpret_cast<const char *>(tile.data()), static_cast<size_t>(memo_group));
    _wire.append(reinterpret_cast<const char *>(card), sizeof(card));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + excerpt_slip));
    _wire.append(reinterpret_cast<const char *>(subject_entry), sizeof(subject_entry));
    res.set_content(_wire, "application/octet-stream");
}
