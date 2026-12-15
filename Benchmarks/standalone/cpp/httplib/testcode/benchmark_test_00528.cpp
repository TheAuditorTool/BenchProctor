// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void reassign_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ckey[32] = {0};
    EVP_EncryptInit_ex(_ctx, EVP_des_ecb(), nullptr, _ckey, nullptr);
    unsigned char _cout[512]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(user_input.c_str()), static_cast<int>(user_input.size() > 512 ? 512 : user_input.size()));
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content("ok", "text/plain");
}

void register_reassign_leads(httplib::Server &svr)
{
    svr.Post("/leads/reassign", [](const httplib::Request &req, httplib::Response &res) { reassign_leads(req, res); });
}
