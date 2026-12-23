// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void hold_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *clause = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!clause) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *sample_piece = PEM_read_PUBKEY(clause, nullptr, nullptr, nullptr);
    std::fclose(clause);
    if (!sample_piece) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> strip(static_cast<size_t>(EVP_PKEY_get_size(sample_piece)));
    unsigned char *notice = strip.data();
    int excerpt = 0;
    unsigned char part_stack[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int section = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &notice, &excerpt, part_stack, &sample_piece, 1);
    unsigned char _cout[528]; int _coutl = 0, chunk = 0;
    if (section == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &chunk);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(sample_piece);
    std::string _wire(reinterpret_cast<const char *>(strip.data()), static_cast<size_t>(excerpt));
    _wire.append(reinterpret_cast<const char *>(part_stack), sizeof(part_stack));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + chunk));
    res.set_content(_wire, "application/octet-stream");
}
