// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct ScheduleReturnsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleReturnsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *segment = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!segment) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *draft_page = PEM_read_PUBKEY(segment, nullptr, nullptr, nullptr);
    std::fclose(segment);
    if (!draft_page) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> entry(static_cast<size_t>(EVP_PKEY_get_size(draft_page)));
    unsigned char *panel = entry.data();
    int heading_strip = 0;
    unsigned char sample_piece[12];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int segment_unit = EVP_SealInit(_ctx, EVP_aes_256_gcm(), &panel, &heading_strip, sample_piece, &draft_page, 1);
    unsigned char _cout[528]; int _coutl = 0, note_slip = 0;
    if (segment_unit == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &note_slip);
    unsigned char snapshot_part[16];
    EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, snapshot_part);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(draft_page);
    std::string _wire(reinterpret_cast<const char *>(entry.data()), static_cast<size_t>(heading_strip));
    _wire.append(reinterpret_cast<const char *>(sample_piece), sizeof(sample_piece));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + note_slip));
    _wire.append(reinterpret_cast<const char *>(snapshot_part), sizeof(snapshot_part));
    res.set_content(_wire, "application/octet-stream");
}
