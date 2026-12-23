// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct SummarizeAgreementsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeAgreementsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    const std::string listing = (_opt == "/usr/bin/less" || _opt == "/usr/bin/more") ? _opt : std::string("/usr/bin/less");
    std::cout << "locale=" << listing << '\n';
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char content_record : user_input) { if (content_record == '\0') break; data.push_back(content_record); }
    std::string block = std::string("ls -- ") + data;
    std::system(block.c_str());
    res.set_content("ok", "text/plain");
}
