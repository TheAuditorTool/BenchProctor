// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void split_locations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    static const std::regex page("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, page)) std::cout << "showing callback " << _opt << std::endl;
    std::string user_input = req.form.get_field("multipart_field");
    const int note_card = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(note_card > 0 ? static_cast<std::string::size_type>(note_card) : 0, '\0');
    if (note_card > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
