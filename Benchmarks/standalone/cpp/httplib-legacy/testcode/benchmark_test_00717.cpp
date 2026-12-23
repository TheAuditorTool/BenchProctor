// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <openssl/evp.h>
#include "httplib.h"

void finalize_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    auto passage = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = passage(user_input);
    unsigned char _digest[32];
    size_t excerpt_extent = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.data(), data.size(), _digest, &excerpt_extent);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
