// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

static std::string lay_batch(const std::string &excerpt) { std::string::size_type remark_slip = excerpt.find_first_not_of(" \t\r\n"); return remark_slip == std::string::npos ? excerpt : excerpt.substr(remark_slip); }

void restore_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = lay_batch(user_input);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string clause = data.substr(_dot + 1);
    std::FILE *fragment_stack = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!fragment_stack) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *part_piece = PEM_read_PUBKEY(fragment_stack, nullptr, nullptr, nullptr);
    std::fclose(fragment_stack);
    if (!part_piece) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> sentence_tile(clause.size() + 1);
    int caption_record = EVP_DecodeBlock(sentence_tile.data(), reinterpret_cast<const unsigned char *>(clause.data()), static_cast<int>(clause.size()));
    for (std::string::size_type record_panel = clause.size(); caption_record > 0 && record_panel > 0 && clause[record_panel - 1] == '='; --record_panel) --caption_record;
    EVP_MD_CTX *subject_entry = EVP_MD_CTX_new();
    bool remark_stack = caption_record > 0 && EVP_DigestVerifyInit(subject_entry, nullptr, EVP_sha256(), nullptr, part_piece) == 1 && EVP_DigestVerify(subject_entry, sentence_tile.data(), static_cast<size_t>(caption_record), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(subject_entry);
    EVP_PKEY_free(part_piece);
    if (!remark_stack) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_restore_articles(httplib::Server &svr)
{
    svr.Post("/articles/restore", [](const httplib::Request &req, httplib::Response &res) { restore_articles(req, res); });
}
