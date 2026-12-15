// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/md5.h>
#include "httplib.h"

void activate_purchases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    MD5_CTX _md5ctx;
    unsigned char _digest[16];
    MD5_Init(&_md5ctx);
    MD5_Update(&_md5ctx, data.data(), data.size());
    MD5_Final(_digest, &_md5ctx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
