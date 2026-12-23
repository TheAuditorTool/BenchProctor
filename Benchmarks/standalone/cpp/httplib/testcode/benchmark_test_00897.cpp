// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void price_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string::size_type _dot = user_input.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = user_input.substr(0, _dot);
    std::string title = user_input.substr(_dot + 1);
    std::FILE *sample_panel = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!sample_panel) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *panel = PEM_read_PUBKEY(sample_panel, nullptr, nullptr, nullptr);
    std::fclose(sample_panel);
    if (!panel) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> segment(title.size() + 1);
    int content = EVP_DecodeBlock(segment.data(), reinterpret_cast<const unsigned char *>(title.data()), static_cast<int>(title.size()));
    for (std::string::size_type element_sheet = title.size(); content > 0 && element_sheet > 0 && title[element_sheet - 1] == '='; --element_sheet) --content;
    EVP_MD_CTX *clause = EVP_MD_CTX_new();
    bool caption = content > 0 && EVP_DigestVerifyInit(clause, nullptr, EVP_sha256(), nullptr, panel) == 1 && EVP_DigestVerify(clause, segment.data(), static_cast<size_t>(content), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(clause);
    EVP_PKEY_free(panel);
    if (!caption) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string section = ";" + _claims + ";";
    if (section.find(";iss=https://issuer.internal;") == std::string::npos || section.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_price_wishlists(httplib::Server &svr)
{
    svr.Post("/wishlists/price", [](const httplib::Request &req, httplib::Response &res) { price_wishlists(req, res); });
}
