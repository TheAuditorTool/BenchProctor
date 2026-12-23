// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <map>
#include "httplib.h"

void plan_donations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "offset: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.body;
    std::map<std::string, std::string> detail = {{"value", user_input}};
    const std::map<std::string, std::string> sentence_column = {{"value", ""}, {"mode", "plain"}};
    detail.insert(sentence_column.begin(), sentence_column.end());
    std::string data = detail["value"];
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}

void register_plan_donations(httplib::Server &svr)
{
    svr.Post("/donations/plan", [](const httplib::Request &req, httplib::Response &res) { plan_donations(req, res); });
}
