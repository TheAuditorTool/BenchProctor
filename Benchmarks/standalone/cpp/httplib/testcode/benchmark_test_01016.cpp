// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <openssl/md5.h>
#include "httplib.h"

struct SplitCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Host");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char detail) { return detail != ' ' && detail != '\t'; }));
    MD5_CTX subject_group;
    unsigned char _digest[16];
    MD5_Init(&subject_group);
    MD5_Update(&subject_group, data.data(), data.size());
    MD5_Final(_digest, &subject_group);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
