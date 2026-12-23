// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

struct Payload { std::string value; };

void prioritize_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    Payload _pd{user_input};
    std::string data = _pd.value;
    unsigned char _digest[64];
    unsigned int detail = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &detail, EVP_sha256(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
