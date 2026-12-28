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

struct ListEnrollmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListEnrollmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "locale=" << _opt.substr(0, _opt_dot) << '\n'; break; }
    }
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string::size_type _dot = user_input.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = user_input.substr(0, _dot);
    std::string topic = user_input.substr(_dot + 1);
    std::FILE *topic_row = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!topic_row) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *text_record = PEM_read_PUBKEY(topic_row, nullptr, nullptr, nullptr);
    std::fclose(topic_row);
    if (!text_record) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(topic.size() + 1);
    int paragraph_stack = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(topic.data()), static_cast<int>(topic.size()));
    for (std::string::size_type card_record = topic.size(); paragraph_stack > 0 && card_record > 0 && topic[card_record - 1] == '='; --card_record) --paragraph_stack;
    EVP_MD_CTX *snapshot_part = EVP_MD_CTX_new();
    bool page_part = paragraph_stack > 0 && EVP_DigestVerifyInit(snapshot_part, nullptr, EVP_sha256(), nullptr, text_record) == 1 && EVP_DigestVerify(snapshot_part, _sig.data(), static_cast<size_t>(paragraph_stack), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(snapshot_part);
    EVP_PKEY_free(text_record);
    if (!page_part) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
