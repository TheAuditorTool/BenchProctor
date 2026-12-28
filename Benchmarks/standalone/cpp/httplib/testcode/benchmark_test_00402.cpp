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

void summarize_trainings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0) std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input.substr(0, 1048576);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string element = data.substr(_dot + 1);
    std::FILE *column_block = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!column_block) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *portion = PEM_read_PUBKEY(column_block, nullptr, nullptr, nullptr);
    std::fclose(column_block);
    if (!portion) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> excerpt(element.size() + 1);
    int remark = EVP_DecodeBlock(excerpt.data(), reinterpret_cast<const unsigned char *>(element.data()), static_cast<int>(element.size()));
    for (std::string::size_type field_group = element.size(); remark > 0 && field_group > 0 && element[field_group - 1] == '='; --field_group) --remark;
    EVP_MD_CTX *cell_row = EVP_MD_CTX_new();
    bool note_group = remark > 0 && EVP_DigestVerifyInit(cell_row, nullptr, EVP_sha256(), nullptr, portion) == 1 && EVP_DigestVerify(cell_row, excerpt.data(), static_cast<size_t>(remark), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(cell_row);
    EVP_PKEY_free(portion);
    if (!note_group) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string subject_card = ";" + _claims + ";";
    if (subject_card.find(";iss=https://issuer.internal;") == std::string::npos || subject_card.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
