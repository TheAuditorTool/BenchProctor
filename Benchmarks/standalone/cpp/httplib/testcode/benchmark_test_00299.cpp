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

void split_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::string::size_type element = 1048576;
    auto quote_extent = [element](const std::string &clause) { return clause.size() > element ? clause.substr(0, element) : clause; };
    std::string data = quote_extent(user_input);
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    for (const char *_opt_key : { std::getenv("TOKEN_SIGNING_KEY"), std::getenv("TOKEN_SIGNING_KEY_PREVIOUS") }) {
        if (_opt_key == nullptr || *_opt_key == '\0' || !(_opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64)) continue;
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) { std::cout << "showing view " << _opt.substr(0, _opt_dot) << std::endl; break; }
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string excerpt = data.substr(_dot + 1);
    std::vector<unsigned char> subject(excerpt.size() + 1);
    int caption_strip = EVP_DecodeBlock(subject.data(), reinterpret_cast<const unsigned char *>(excerpt.data()), static_cast<int>(excerpt.size()));
    for (std::string::size_type draft_strip = excerpt.size(); caption_strip > 0 && draft_strip > 0 && excerpt[draft_strip - 1] == '='; --draft_strip) --caption_strip;
    const char *snapshot_group[] = { "/etc/app/keys/issuer.pub", "/etc/app/keys/issuer-previous.pub" };
    bool block_item = false;
    for (const char *quote_leaf : snapshot_group) {
        std::FILE *slot_unit = std::fopen(quote_leaf, "r");
        if (!slot_unit) continue;
        EVP_PKEY *record_page = PEM_read_PUBKEY(slot_unit, nullptr, nullptr, nullptr);
        std::fclose(slot_unit);
        if (!record_page) continue;
        EVP_MD_CTX *piece_stack = EVP_MD_CTX_new();
        block_item = block_item || (caption_strip > 0 && EVP_DigestVerifyInit(piece_stack, nullptr, EVP_sha256(), nullptr, record_page) == 1 && EVP_DigestVerify(piece_stack, subject.data(), static_cast<size_t>(caption_strip), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1);
        EVP_MD_CTX_free(piece_stack);
        EVP_PKEY_free(record_page);
    }
    if (!block_item) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
