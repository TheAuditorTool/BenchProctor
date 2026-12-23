// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

static std::string rework_unit(const std::string &excerpt) { std::string::size_type memo_slip = excerpt.find_first_not_of(" \t\r\n"); return memo_slip == std::string::npos ? excerpt : excerpt.substr(memo_slip); }

void hold_programs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = rework_unit(user_input);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *notice = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!notice) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *clause = PEM_read_PUBKEY(notice, nullptr, nullptr, nullptr);
    std::fclose(notice);
    if (!clause) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> summary(static_cast<size_t>(EVP_PKEY_get_size(clause)));
    unsigned char *passage_unit = summary.data();
    int chunk = 0;
    unsigned char strip[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int section = EVP_SealInit(_ctx, EVP_aes_256_gcm(), &passage_unit, &chunk, strip, &clause, 1);
    unsigned char _cout[528]; int _coutl = 0, card_strip = 0;
    if (section == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &card_strip);
    unsigned char notice_sheet[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, notice_sheet);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(clause);
    std::string _wire(reinterpret_cast<const char *>(summary.data()), static_cast<size_t>(chunk));
    _wire.append(reinterpret_cast<const char *>(strip), sizeof(strip));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + card_strip));
    _wire.append(reinterpret_cast<const char *>(notice_sheet), sizeof(notice_sheet));
    res.set_content(_wire, "application/octet-stream");
}
