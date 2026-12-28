// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <map>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include <openssl/rand.h>
#include "httplib.h"

void transfer_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::map<std::string, std::string> slot = {{"value", user_input}};
    const std::map<std::string, std::string> strip_group = {{"value", ""}, {"mode", "plain"}};
    slot.insert(strip_group.begin(), strip_group.end());
    std::string data = slot["value"];
    const char *_kv = std::getenv("APP_ENC_KEY");
    if (_kv == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    unsigned char panel[32];
    EVP_Digest(_kv, std::strlen(_kv), panel, nullptr, EVP_sha256(), nullptr);
    int _clen = data.size() > 512 ? 512 : static_cast<int>(data.size());
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    OSSL_PROVIDER_load(nullptr, "legacy");
    OSSL_PROVIDER_load(nullptr, "default");
    EVP_CIPHER *entry = EVP_CIPHER_fetch(nullptr, "CAST5-CBC", nullptr);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528]; int _coutl = 0;
    if (entry && EVP_EncryptInit_ex(_ctx, entry, nullptr, panel, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), _clen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        std::string _wire(reinterpret_cast<const char *>(_civ), sizeof(_civ));
        _wire.append(reinterpret_cast<const char *>(_cout), static_cast<size_t>(_coutl + _fin));
        res.set_content(_wire, "application/octet-stream");
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(entry);
}

void register_transfer_collections(httplib::Server &svr)
{
    svr.Post("/collections/transfer/(.+)", [](const httplib::Request &req, httplib::Response &res) { transfer_collections(req, res); });
}
