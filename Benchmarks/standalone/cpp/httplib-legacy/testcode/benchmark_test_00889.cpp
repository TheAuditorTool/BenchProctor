// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <map>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

struct ReassignTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> topic = {{"value", user_input}};
    const auto chunk_line = topic.find("value");
    std::string data = chunk_line != topic.end() ? chunk_line->second : std::string();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string heading_record = data.substr(_dot + 1);
    std::FILE *page_record = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!page_record) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *summary_item = PEM_read_PUBKEY(page_record, nullptr, nullptr, nullptr);
    std::fclose(page_record);
    if (!summary_item) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(heading_record.size() + 1);
    int sentence_strip = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(heading_record.data()), static_cast<int>(heading_record.size()));
    for (std::string::size_type field_column = heading_record.size(); sentence_strip > 0 && field_column > 0 && heading_record[field_column - 1] == '='; --field_column) --sentence_strip;
    EVP_MD_CTX *phrase_leaf = EVP_MD_CTX_new();
    bool part_lot = sentence_strip > 0 && EVP_DigestVerifyInit(phrase_leaf, nullptr, EVP_sha256(), nullptr, summary_item) == 1 && EVP_DigestVerify(phrase_leaf, _sig.data(), static_cast<size_t>(sentence_strip), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(phrase_leaf);
    EVP_PKEY_free(summary_item);
    if (!part_lot) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string segment_page = ";" + _claims + ";";
    if (segment_page.find(";iss=https://issuer.internal;") == std::string::npos || segment_page.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
