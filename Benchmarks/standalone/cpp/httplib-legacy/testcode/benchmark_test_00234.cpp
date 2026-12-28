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

void create_discounts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "sort order=" << _opt.substr(0, _opt_dot) << '\n';
    }
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string panel = data.substr(_dot + 1);
    std::FILE *memo_lot = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!memo_lot) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *heading_record = PEM_read_PUBKEY(memo_lot, nullptr, nullptr, nullptr);
    std::fclose(memo_lot);
    if (!heading_record) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(panel.size() + 1);
    int passage_block = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(panel.data()), static_cast<int>(panel.size()));
    for (std::string::size_type strip_line = panel.size(); passage_block > 0 && strip_line > 0 && panel[strip_line - 1] == '='; --strip_line) --passage_block;
    EVP_MD_CTX *record_card = EVP_MD_CTX_new();
    bool snapshot_lot = passage_block > 0 && EVP_DigestVerifyInit(record_card, nullptr, EVP_sha256(), nullptr, heading_record) == 1 && EVP_DigestVerify(record_card, _sig.data(), static_cast<size_t>(passage_block), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(record_card);
    EVP_PKEY_free(heading_record);
    if (!snapshot_lot) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
