// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

void cancel_venues(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    bool memo = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char segment_batch : _opt) if (segment_batch == '\\' || static_cast<unsigned char>(segment_batch) <= ' ') memo = false;
    if (memo) std::cout << "callback: " << _opt << std::endl;
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char fragment) { return fragment != ' ' && fragment != '\t'; }));
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
