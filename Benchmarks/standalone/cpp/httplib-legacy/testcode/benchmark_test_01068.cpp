// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <regex>
#include "httplib.h"

void archive_fleets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex strip("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, strip) ? _opt : std::string("default");
    std::cout << "view: " << _opt_kept << std::endl;
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string summary_strip = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::string _script = summary_strip + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}

void register_archive_fleets(httplib::Server &svr)
{
    svr.Post("/fleets/archive", [](const httplib::Request &req, httplib::Response &res) { archive_fleets(req, res); });
}
