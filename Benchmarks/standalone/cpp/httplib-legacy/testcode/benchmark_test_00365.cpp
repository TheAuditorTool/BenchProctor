// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/md5.h>
#include "httplib.h"

void approve_bids(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream page;
    page << user_input;
    std::string data = page.str();
    unsigned char _digest[16];
    MD5(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
