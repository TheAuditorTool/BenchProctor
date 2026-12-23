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

void lock_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *extent = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!extent) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *segment_field = PEM_read_PUBKEY(extent, nullptr, nullptr, nullptr);
    std::fclose(extent);
    if (!segment_field) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> portion(static_cast<size_t>(EVP_PKEY_get_size(segment_field)));
    unsigned char *card = portion.data();
    int passage = 0;
    unsigned char sentence_column[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int phrase = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &card, &passage, sentence_column, &segment_field, 1);
    unsigned char _cout[528]; int _coutl = 0, listing = 0;
    if (phrase == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &listing);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(segment_field);
    const char *sentence = std::getenv("DATA_MAC_KEY");
    if (sentence == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string portion_entry(reinterpret_cast<const char *>(sentence_column), sizeof(sentence_column));
    portion_entry.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + listing));
    unsigned char fragment_lot[32];
    HMAC(EVP_sha256(), sentence, static_cast<int>(std::strlen(sentence)), reinterpret_cast<const unsigned char *>(portion_entry.data()), portion_entry.size(), fragment_lot, nullptr);
    std::string _wire(reinterpret_cast<const char *>(portion.data()), static_cast<size_t>(passage));
    _wire.append(reinterpret_cast<const char *>(sentence_column), sizeof(sentence_column));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + listing));
    _wire.append(reinterpret_cast<const char *>(fragment_lot), sizeof(fragment_lot));
    res.set_content(_wire, "application/octet-stream");
}
