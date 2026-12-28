// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void publish_visits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    const std::string _opt = req.get_param_value("view");
    static const std::regex clause("^[a-zA-Z0-9_.%]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, clause)) std::cout << "view: " << _opt << std::endl;
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string note_lot = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _script = std::string("getent hosts -- ") + note_lot + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}

void register_publish_visits(httplib::Server &svr)
{
    svr.Post("/visits/publish", [](const httplib::Request &req, httplib::Response &res) { publish_visits(req, res); });
}
