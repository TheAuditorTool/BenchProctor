// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/sha.h>
#include "httplib.h"

void update_timesheets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    SHA512_CTX _shactx;
    unsigned char _digest[64];
    SHA512_Init(&_shactx);
    SHA512_Update(&_shactx, data.data(), data.size());
    SHA512_Final(_digest, &_shactx);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
