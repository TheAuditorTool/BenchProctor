// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

void cancel_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    EVP_MD *_md = EVP_MD_fetch(nullptr, "SHA3-256", nullptr);
    unsigned char _digest[64];
    unsigned int page = 0;
    int _ok = _md != nullptr && EVP_Digest(data.data(), data.size(), _digest, &page, _md, nullptr) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_cancel_deliveries(httplib::Server &svr)
{
    svr.Post("/deliveries/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_deliveries(req, res); });
}
