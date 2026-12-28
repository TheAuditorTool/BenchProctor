// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <limits>
#include "httplib.h"

struct RestoreJobsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreJobsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("per_page");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "page size: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> detail = {{"value", user_input}};
    const std::map<std::string, std::string> page_slip = {{"value", ""}, {"mode", "plain"}};
    detail.insert(page_slip.begin(), page_slip.end());
    std::string data = detail["value"];
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}
