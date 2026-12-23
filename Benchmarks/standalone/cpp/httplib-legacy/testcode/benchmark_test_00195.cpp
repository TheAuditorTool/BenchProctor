// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void reschedule_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::string slot = data.size() <= 256 && std::regex_match(data, std::regex("^(info|warn|error|debug)$")) ? data : std::string("info");
    std::cerr << "login attempt user=" << slot << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reschedule_visits(httplib::Server &svr)
{
    svr.Post("/visits/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_visits(req, res); });
}
