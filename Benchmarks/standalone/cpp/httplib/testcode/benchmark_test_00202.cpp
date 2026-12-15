// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

void restore_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}
