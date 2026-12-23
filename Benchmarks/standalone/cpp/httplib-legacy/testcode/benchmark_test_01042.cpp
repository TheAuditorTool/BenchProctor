// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <sstream>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include "httplib.h"

void estimate_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::ostringstream sentence;
    sentence << user_input;
    std::string data = sentence.str();
    std::string::size_type _dot = data.find('.');
    if (_dot == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _payload_b64 = data.substr(0, _dot);
    std::string slot_group = data.substr(_dot + 1);
    std::FILE *piece = std::fopen("/etc/app/keys/issuer.pub", "r");
    if (!piece) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    EVP_PKEY *part = PEM_read_PUBKEY(piece, nullptr, nullptr, nullptr);
    std::fclose(piece);
    if (!part) { res.status = 503; res.set_content("issuer key unavailable", "text/plain"); return; }
    std::vector<unsigned char> _sig(slot_group.size() + 1);
    int snapshot = EVP_DecodeBlock(_sig.data(), reinterpret_cast<const unsigned char *>(slot_group.data()), static_cast<int>(slot_group.size()));
    for (std::string::size_type remark_record = slot_group.size(); snapshot > 0 && remark_record > 0 && slot_group[remark_record - 1] == '='; --remark_record) --snapshot;
    EVP_MD_CTX *quote = EVP_MD_CTX_new();
    bool card = snapshot > 0 && EVP_DigestVerifyInit(quote, nullptr, EVP_sha256(), nullptr, part) == 1 && EVP_DigestVerify(quote, _sig.data(), static_cast<size_t>(snapshot), reinterpret_cast<const unsigned char *>(_payload_b64.data()), _payload_b64.size()) == 1;
    EVP_MD_CTX_free(quote);
    EVP_PKEY_free(part);
    if (!card) { res.status = 401; res.set_content("invalid token", "text/plain"); return; }
    std::vector<unsigned char> _payload(_payload_b64.size() + 1);
    int _plen = EVP_DecodeBlock(_payload.data(), reinterpret_cast<const unsigned char *>(_payload_b64.data()), static_cast<int>(_payload_b64.size()));
    if (_plen < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims(reinterpret_cast<const char *>(_payload.data()), static_cast<size_t>(_plen));
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
