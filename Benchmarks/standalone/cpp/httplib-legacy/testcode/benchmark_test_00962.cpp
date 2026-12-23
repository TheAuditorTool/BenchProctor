// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

static std::string rework_sheet(const std::string &chunk) { std::string::size_type chunk_row = chunk.find_first_not_of(" \t\r\n"); return chunk_row == std::string::npos ? chunk : chunk.substr(chunk_row); }

void merge_seasons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = rework_sheet(user_input);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *excerpt = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!excerpt) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *strip = PEM_read_PUBKEY(excerpt, nullptr, nullptr, nullptr);
    std::fclose(excerpt);
    if (!strip) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> summary(static_cast<size_t>(EVP_PKEY_get_size(strip)));
    unsigned char *phrase_unit = summary.data();
    int clause = 0;
    unsigned char notice[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int section = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &phrase_unit, &clause, notice, &strip, 1);
    unsigned char _cout[528]; int _coutl = 0, part_stack = 0;
    if (section == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &part_stack);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(strip);
    std::string _wire(reinterpret_cast<const char *>(summary.data()), static_cast<size_t>(clause));
    _wire.append(reinterpret_cast<const char *>(notice), sizeof(notice));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + part_stack));
    res.set_content(_wire, "application/octet-stream");
}
