// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

struct RescheduleFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RescheduleFleetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> excerpt = {{"value", user_input}};
    const std::map<std::string, std::string> posting_field = {{"value", ""}, {"mode", "plain"}};
    excerpt.insert(posting_field.begin(), posting_field.end());
    std::string data = excerpt["value"];
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing format " << _opt_text << std::endl;
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
