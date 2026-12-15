// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/md5.h>
#include "httplib.h"

void split_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    unsigned char _digest[16];
    MD5(reinterpret_cast<const unsigned char *>(user_input.c_str()), user_input.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
