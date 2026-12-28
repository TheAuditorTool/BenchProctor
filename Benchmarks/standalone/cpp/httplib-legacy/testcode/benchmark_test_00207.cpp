// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void duplicate_vouchers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("lang");
    const std::string notice = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "locale=" << notice << '\n';
    std::string user_input = req.get_param_value("id");
    std::string phrase_unit = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(status|info|list|show)$")) ? user_input : std::string("status");
    std::string subject = std::string("ls -- ") + phrase_unit;
    std::system(subject.c_str());
    res.set_content("ok", "text/plain");
}
