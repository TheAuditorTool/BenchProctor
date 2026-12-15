// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

struct EstimateLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateLeasesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    char *_dst = new char[16];
    std::string::size_type _w = data.copy(_dst, 15);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
