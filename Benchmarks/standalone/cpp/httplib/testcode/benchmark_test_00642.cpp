// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void notify_addresses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ckey[32] = {0};
    EVP_EncryptInit_ex(_ctx, EVP_des_ecb(), nullptr, _ckey, nullptr);
    unsigned char _cout[512]; int _coutl = 0;
    EVP_EncryptUpdate(_ctx, _cout, &_coutl, reinterpret_cast<const unsigned char *>(data.c_str()), static_cast<int>(data.size() > 512 ? 512 : data.size()));
    EVP_CIPHER_CTX_free(_ctx);
    res.set_content("ok", "text/plain");
}

void register_notify_addresses(httplib::Server &svr)
{
    svr.Post("/addresses/notify", [](const httplib::Request &req, httplib::Response &res) { notify_addresses(req, res); });
}
