// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void close_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *remark = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!remark) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *phrase_panel = PEM_read_PUBKEY(remark, nullptr, nullptr, nullptr);
    std::fclose(remark);
    if (!phrase_panel) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> page(static_cast<size_t>(EVP_PKEY_get_size(phrase_panel)));
    unsigned char *entry = page.data();
    int slot = 0;
    unsigned char content_sheet[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int segment = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &entry, &slot, content_sheet, &phrase_panel, 1);
    unsigned char _cout[528]; int _coutl = 0, listing = 0;
    if (segment == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &listing);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(phrase_panel);
    std::string _wire(reinterpret_cast<const char *>(page.data()), static_cast<size_t>(slot));
    _wire.append(reinterpret_cast<const char *>(content_sheet), sizeof(content_sheet));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + listing));
    res.set_content(_wire, "application/octet-stream");
}
