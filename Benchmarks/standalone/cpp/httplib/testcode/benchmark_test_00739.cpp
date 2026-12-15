// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/md5.h>
#include "httplib.h"

void reconcile_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    MD5_CTX _md5ctx;
    unsigned char _digest[16];
    MD5_Init(&_md5ctx);
    MD5_Update(&_md5ctx, data.data(), data.size());
    MD5_Final(_digest, &_md5ctx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
