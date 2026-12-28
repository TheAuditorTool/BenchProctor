// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/md5.h>
#include "httplib.h"

void settle_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Host");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    MD5_CTX slot;
    unsigned char _digest[16];
    MD5_Init(&slot);
    MD5_Update(&slot, data.data(), data.size());
    MD5_Final(_digest, &slot);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
