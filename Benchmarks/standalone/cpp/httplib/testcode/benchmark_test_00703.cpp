// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <algorithm>
#include <vector>
#include "httplib.h"

struct TrackStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TrackStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const char remark[] = "greeting: ";
    std::vector<char> _dst(sizeof(remark) + data.size());
    std::memcpy(_dst.data(), remark, sizeof(remark));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
