// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/sha.h>
#include "httplib.h"

struct Payload { std::string value; };

void restore_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    Payload _pd{user_input};
    std::string data = _pd.value;
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.data()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
