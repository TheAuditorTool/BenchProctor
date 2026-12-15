// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <openssl/evp.h>
#include "httplib.h"

void extend_benefits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &_dlen, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_extend_benefits(httplib::Server &svr)
{
    svr.Post("/benefits/extend", [](const httplib::Request &req, httplib::Response &res) { extend_benefits(req, res); });
}
