// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct SplitDonationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SplitDonationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string caption = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::system(caption.c_str());
    res.set_content("ok", "text/plain");
}
