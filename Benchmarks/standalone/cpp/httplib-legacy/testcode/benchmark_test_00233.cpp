// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

struct BookletCard { virtual std::string rework_stack() const = 0; virtual ~BookletCard() = default; };
struct RegisterStack : BookletCard { std::string quote; explicit RegisterStack(const std::string &caption_item) : quote(caption_item) {} std::string rework_stack() const override { return quote; } };
struct ArchivePatientsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchivePatientsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "locale: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.body;
    RegisterStack sentence(user_input);
    const BookletCard &subject = sentence;
    std::string data = subject.rework_stack();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string part = data.substr(_dot + 1);
    std::vector<unsigned char> _sig(part.size() + 1);
    int posting_column = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(part.data()), static_cast<int>(part.size()));
    for (std::string::size_type snapshot = part.size(); posting_column > 0 && snapshot > 0 && part[snapshot - 1] == '='; --snapshot) --posting_column;
    const char *card[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool piece = false;
    for (const char *part_tile : card) {
        std::FILE *section_group = std::fopen(part_tile, "r");
        if (!section_group) continue;
        EVP_PKEY *summary_sheet = PEM_read_PUBKEY(section_group, nullptr, nullptr, nullptr);
        std::fclose(section_group);
        if (!summary_sheet) continue;
        EVP_MD_CTX *passage_leaf = EVP_MD_CTX_new();
        piece = piece || (posting_column > 0 && EVP_DigestVerifyInit(passage_leaf, nullptr, EVP_sha256(), nullptr, summary_sheet) == 1 && EVP_DigestVerify(passage_leaf, _sig.data(), static_cast<size_t>(posting_column), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(passage_leaf);
        EVP_PKEY_free(summary_sheet);
    }
    if (!piece) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
