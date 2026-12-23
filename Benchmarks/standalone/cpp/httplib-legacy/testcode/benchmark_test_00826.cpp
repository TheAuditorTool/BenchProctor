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

void settle_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_param_value("view");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "showing view " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string snapshot = data.substr(_dot + 1);
    std::FILE *passage_block = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!passage_block) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *sentence = PEM_read_PUBKEY(passage_block, nullptr, nullptr, nullptr);
    std::fclose(passage_block);
    if (!sentence) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(snapshot.size() + 1);
    int subject = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(snapshot.data()), static_cast<int>(snapshot.size()));
    for (std::string::size_type quote = snapshot.size(); subject > 0 && quote > 0 && snapshot[quote - 1] == '='; --quote) --subject;
    EVP_MD_CTX *phrase_leaf = EVP_MD_CTX_new();
    bool piece = subject > 0 && EVP_DigestVerifyInit(phrase_leaf, nullptr, EVP_sha256(), nullptr, sentence) == 1 && EVP_DigestVerify(phrase_leaf, _sig.data(), static_cast<size_t>(subject), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(phrase_leaf);
    EVP_PKEY_free(sentence);
    if (!piece) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string part = ";" + _claims + ";";
    if (part.find(";iss=https://issuer.internal;") == std::string::npos || part.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
