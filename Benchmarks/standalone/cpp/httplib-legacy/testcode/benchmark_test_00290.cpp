// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/evp.h>
#include "httplib.h"

void estimate_contacts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &_dlen, EVP_md5(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_estimate_contacts(httplib::Server &svr)
{
    svr.Post("/contacts/estimate/(.+)", [](const httplib::Request &req, httplib::Response &res) { estimate_contacts(req, res); });
}
