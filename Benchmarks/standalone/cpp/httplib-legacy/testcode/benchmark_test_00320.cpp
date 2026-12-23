// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/md5.h>
#include "httplib.h"

static std::string regroup_leaf(const std::string &s) { std::string::size_type passage = s.find_first_not_of(" \t\r\n"); return passage == std::string::npos ? s : s.substr(passage); }

void archive_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = regroup_leaf(user_input);
    MD5_CTX sentence_sheet;
    unsigned char _digest[16];
    MD5_Init(&sentence_sheet);
    MD5_Update(&sentence_sheet, data.data(), data.size());
    MD5_Final(_digest, &sentence_sheet);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
