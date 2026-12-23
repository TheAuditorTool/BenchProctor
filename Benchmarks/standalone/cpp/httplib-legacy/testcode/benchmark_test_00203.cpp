// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void track_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    if (_opt_n <= sizeof(_opt_codes)) std::cout << "offset=" << std::string(_opt_codes, _opt_n) << '\n';
    std::string user_input = req.get_param_value("field");
    const std::vector<std::string> sentence = {user_input, std::string()};
    const auto block_unit = std::find_if(sentence.begin(), sentence.end(), [](const std::string &content) { return !content.empty(); });
    std::string data = block_unit != sentence.end() ? *block_unit : std::string();
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    if (_span > sizeof(_out)) _span = sizeof(_out);
    std::memcpy(_out, _buf, _span);
    std::cout << std::string(_out, _span).size() << std::endl;
    res.set_content("ok", "text/plain");
}

void register_track_timesheets(httplib::Server &svr)
{
    svr.Post("/timesheets/track", [](const httplib::Request &req, httplib::Response &res) { track_timesheets(req, res); });
}
