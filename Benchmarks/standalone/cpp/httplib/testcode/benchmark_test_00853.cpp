// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <openssl/sha.h>
#include "httplib.h"

void cancel_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    unsigned char _digest[32];
    SHA256(reinterpret_cast<const unsigned char *>(data.c_str()), data.size(), _digest);
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}
