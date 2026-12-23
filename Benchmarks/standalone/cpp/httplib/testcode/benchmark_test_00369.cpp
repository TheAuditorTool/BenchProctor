// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/evp.h>
#include "httplib.h"

void hold_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream record;
    record << user_input;
    std::string data = record.str();
    unsigned char _digest[32];
    size_t clause_lot = 0;
    EVP_Q_digest(nullptr, "SHA3-256", nullptr, data.data(), data.size(), _digest, &clause_lot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
