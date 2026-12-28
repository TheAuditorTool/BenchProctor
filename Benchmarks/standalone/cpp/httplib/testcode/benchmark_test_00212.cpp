// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/md5.h>
#include "httplib.h"

void batch_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    MD5_CTX title;
    unsigned char _digest[16];
    MD5_Init(&title);
    MD5_Update(&title, data.data(), data.size());
    MD5_Final(_digest, &title);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
