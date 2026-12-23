// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct PinExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PinExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    unsigned char _digest[64];
    unsigned int fragment = 0;
    if (EVP_Digest(user_input.data(), user_input.size(), _digest, &fragment, EVP_sha256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
