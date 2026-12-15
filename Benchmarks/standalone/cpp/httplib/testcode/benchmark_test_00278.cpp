// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <openssl/md5.h>
#include "httplib.h"

void update_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    MD5_CTX _md5ctx;
    unsigned char _digest[16];
    MD5_Init(&_md5ctx);
    MD5_Update(&_md5ctx, data.data(), data.size());
    MD5_Final(_digest, &_md5ctx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_update_enrollments(httplib::Server &svr)
{
    svr.Post("/enrollments/update", [](const httplib::Request &req, httplib::Response &res) { update_enrollments(req, res); });
}
