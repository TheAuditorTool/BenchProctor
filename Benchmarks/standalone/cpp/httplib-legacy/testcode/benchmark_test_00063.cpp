// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <map>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void reserve_registrations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::map<std::string, std::string> slot = {{"value", user_input}};
    const std::map<std::string, std::string> title_page = {{"value", ""}, {"mode", "plain"}};
    slot.insert(title_page.begin(), title_page.end());
    std::string data = slot["value"];
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    std::FILE *listing = std::fopen("/etc/app/keys/archive.pub", "r");
    if (!listing) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    EVP_PKEY *entry = PEM_read_PUBKEY(listing, nullptr, nullptr, nullptr);
    std::fclose(listing);
    if (!entry) { res.status = 503; res.set_content("archive key unavailable", "text/plain"); return; }
    std::vector<unsigned char> remark(static_cast<size_t>(EVP_PKEY_get_size(entry)));
    unsigned char *heading_extent = remark.data();
    int page = 0;
    unsigned char segment[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int panel = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &heading_extent, &page, segment, &entry, 1);
    unsigned char _cout[528]; int _coutl = 0, item_line = 0;
    if (panel == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen) == 1) EVP_SealFinal(_ctx, _cout + _coutl, &item_line);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(entry);
    std::string _wire(reinterpret_cast<const char *>(remark.data()), static_cast<size_t>(page));
    _wire.append(reinterpret_cast<const char *>(segment), sizeof(segment));
    _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + item_line));
    res.set_content(_wire, "application/octet-stream");
}

void register_reserve_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/reserve", [](const httplib::Request &req, httplib::Response &res) { reserve_registrations(req, res); });
}
