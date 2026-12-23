// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <openssl/md5.h>
#include "httplib.h"

void settle_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    MD5_CTX paragraph;
    unsigned char _digest[16];
    MD5_Init(&paragraph);
    MD5_Update(&paragraph, data.data(), data.size());
    MD5_Final(_digest, &paragraph);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
