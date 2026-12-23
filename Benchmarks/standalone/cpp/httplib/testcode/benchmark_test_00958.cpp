// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <openssl/evp.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>
#include <openssl/pem.h>
#include "httplib.h"

void track_coupons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "showing format " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.get_param_value("id");
    const std::vector<std::string> clause = {user_input, std::string()};
    const auto title_sheet = std::find_if(clause.begin(), clause.end(), [](const std::string &caption) { return !caption.empty(); });
    std::string data = title_sheet != clause.end() ? *title_sheet : std::string();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string segment = data.substr(_dot + 1);
    std::FILE *section = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!section) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *block_strip = PEM_read_PUBKEY(section, nullptr, nullptr, nullptr);
    std::fclose(section);
    if (!block_strip) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> title(segment.size() + 1);
    int content = EVP_DecodeBlock(title.data(), reinterpret_cast<const unsigned char *>(segment.data()), static_cast<int>(segment.size()));
    for (std::string::size_type panel = segment.size(); content > 0 && panel > 0 && segment[panel - 1] == '='; --panel) --content;
    EVP_MD_CTX *item_leaf = EVP_MD_CTX_new();
    bool cell_card = content > 0 && EVP_DigestVerifyInit(item_leaf, nullptr, EVP_sha256(), nullptr, block_strip) == 1 && EVP_DigestVerify(item_leaf, title.data(), static_cast<size_t>(content), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(item_leaf);
    EVP_PKEY_free(block_strip);
    if (!cell_card) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
