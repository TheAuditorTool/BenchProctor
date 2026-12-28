// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/sha.h>
#include "httplib.h"

void submit_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream notice;
    notice << user_input;
    std::string data = notice.str();
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
