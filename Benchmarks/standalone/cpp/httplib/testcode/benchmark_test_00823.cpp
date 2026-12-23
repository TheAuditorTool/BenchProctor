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

void estimate_devices(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string::size_type _opt_dot = _opt.rfind('.');
    const char *_opt_key = std::getenv("TOKEN_SIGNING_KEY");
    if (_opt_key != nullptr && *_opt_key != '\0' && _opt_dot != std::string::npos && _opt.size() - _opt_dot - 1 == 64) {
        unsigned char _opt_mac[32];
        HMAC(EVP_sha256(), _opt_key, static_cast<int>(std::strlen(_opt_key)), reinterpret_cast<const unsigned char *>(_opt.data()), _opt_dot, _opt_mac, nullptr);
        char _opt_hex[65];
        for (int _opt_i = 0; _opt_i < 32; ++_opt_i) std::snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt.data() + _opt_dot + 1, 64) == 0 && _opt.compare(0, 15, "aud=orders-api;") == 0) std::cout << "format: " << _opt.substr(0, _opt_dot) << std::endl;
    }
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string::size_type caption = 1048576;
    auto strip_sheet = [caption](const std::string &title) { return title.size() > caption ? title.substr(0, caption) : title; };
    std::string data = strip_sheet(user_input);
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string segment = data.substr(_dot + 1);
    std::FILE *panel = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!panel) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *passage_record = PEM_read_PUBKEY(panel, nullptr, nullptr, nullptr);
    std::fclose(panel);
    if (!passage_record) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> content(segment.size() + 1);
    int clause = EVP_DecodeBlock(content.data(), reinterpret_cast<const unsigned char *>(segment.data()), static_cast<int>(segment.size()));
    for (std::string::size_type section = segment.size(); clause > 0 && section > 0 && segment[section - 1] == '='; --section) --clause;
    EVP_MD_CTX *text_part = EVP_MD_CTX_new();
    bool part_entry = clause > 0 && EVP_DigestVerifyInit(text_part, nullptr, EVP_sha256(), nullptr, passage_record) == 1 && EVP_DigestVerify(text_part, content.data(), static_cast<size_t>(clause), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(text_part);
    EVP_PKEY_free(passage_record);
    if (!part_entry) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    const std::string summary_stack = ";" + _claims + ";";
    if (summary_stack.find(";iss=https://issuer.internal;") == std::string::npos || summary_stack.find(";aud=orders-api;") == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_estimate_devices(httplib::Server &svr)
{
    svr.Post("/devices/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_devices(req, res); });
}
