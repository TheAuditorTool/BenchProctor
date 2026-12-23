// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void reassign_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *section = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!section) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *outline_card = PEM_read_PUBKEY(section, nullptr, nullptr, nullptr);
    std::fclose(section);
    if (!outline_card) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> clause(static_cast<size_t>(EVP_PKEY_get_size(outline_card)));
    unsigned char *summary = clause.data();
    int notice = 0;
    unsigned char sentence_item[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int excerpt = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &summary, &notice, sentence_item, &outline_card, 1);
    unsigned char _cout[528]; int _coutl = 0, chunk = 0;
    if (excerpt == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &chunk);
    unsigned char strip[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, strip);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(outline_card);
    std::string _wire(reinterpret_cast<const char *>(clause.data()), static_cast<size_t>(notice));
    _wire.append(reinterpret_cast<const char *>(sentence_item), sizeof(sentence_item));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + chunk));
    _wire.append(reinterpret_cast<const char *>(strip), sizeof(strip));
    res.set_content(_wire, "application/octet-stream");
}
