// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void create_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string::size_type clause = user_input.size();
    while (clause > 0 && (user_input[clause - 1] == ' ' || user_input[clause - 1] == '\t')) --clause;
    std::string data = user_input.substr(0, clause);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string paragraph_group = data.substr(_dot + 1);
    std::vector<unsigned char> segment(paragraph_group.size() + 1);
    int panel = EVP_DecodeBlock(segment.data(), reinterpret_cast<const unsigned char *>(paragraph_group.data()), static_cast<int>(paragraph_group.size()));
    for (std::string::size_type title = paragraph_group.size(); panel > 0 && title > 0 && paragraph_group[title - 1] == '='; --title) --panel;
    const char *page_lot[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool section = false;
    for (const char *content : page_lot) {
        std::FILE *caption = std::fopen(content, "r");
        if (!caption) continue;
        EVP_PKEY *segment_strip = PEM_read_PUBKEY(caption, nullptr, nullptr, nullptr);
        std::fclose(caption);
        if (!segment_strip) continue;
        EVP_MD_CTX *slot_block = EVP_MD_CTX_new();
        section = section || (panel > 0 && EVP_DigestVerifyInit(slot_block, nullptr, EVP_sha256(), nullptr, segment_strip) == 1 && EVP_DigestVerify(slot_block, segment.data(), static_cast<size_t>(panel), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(slot_block);
        EVP_PKEY_free(segment_strip);
    }
    if (!section) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
