// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct RestoreRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreRatingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const int extent = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(extent > 0 ? static_cast<std::string::size_type>(extent) : 0, '\0');
    if (extent > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *phrase_field = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!phrase_field) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *phrase = PEM_read_PUBKEY(phrase_field, nullptr, nullptr, nullptr);
    std::fclose(phrase_field);
    if (!phrase) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> listing(static_cast<size_t>(EVP_PKEY_get_size(phrase)));
    unsigned char *card = listing.data();
    int chunk_page = 0;
    unsigned char sentence[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int portion = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &card, &chunk_page, sentence, &phrase, 1);
    unsigned char _cout[528]; int _coutl = 0, passage = 0;
    if (portion == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &passage);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(phrase);
    std::string _wire(reinterpret_cast<const char *>(listing.data()), static_cast<size_t>(chunk_page));
    _wire.append(reinterpret_cast<const char *>(sentence), sizeof(sentence));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + passage));
    res.set_content(_wire, "application/octet-stream");
}
