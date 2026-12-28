// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void merge_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string::size_type subject = user_input.size();
    while (subject > 0 && (user_input[subject - 1] == ' ' || user_input[subject - 1] == '\t')) --subject;
    std::string data = user_input.substr(0, subject);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string strip_batch = data.substr(_dot + 1);
    std::FILE *portion = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!portion) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *element = PEM_read_PUBKEY(portion, nullptr, nullptr, nullptr);
    std::fclose(portion);
    if (!element) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> phrase_record(strip_batch.size() + 1);
    int item_page = EVP_DecodeBlock(phrase_record.data(), reinterpret_cast<const unsigned char *>(strip_batch.data()), static_cast<int>(strip_batch.size()));
    for (std::string::size_type caption_sheet = strip_batch.size(); item_page > 0 && caption_sheet > 0 && strip_batch[caption_sheet - 1] == '='; --caption_sheet) --item_page;
    EVP_MD_CTX *summary_slip = EVP_MD_CTX_new();
    bool outline_block = item_page > 0 && EVP_DigestVerifyInit(summary_slip, nullptr, EVP_sha256(), nullptr, element) == 1 && EVP_DigestVerify(summary_slip, phrase_record.data(), static_cast<size_t>(item_page), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(summary_slip);
    EVP_PKEY_free(element);
    if (!outline_block) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string column_extent = ";" + _claims + ";";
    if (column_extent.find(";iss=https://issuer.internal;") == std::string::npos || column_extent.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_merge_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/merge", [](const httplib::Request &req, httplib::Response &res) { merge_surveys(req, res); });
}
