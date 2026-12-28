// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sys/wait.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void tally_products(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex subject("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, subject) ? _opt : std::string("default");
    std::cout << "view: " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char paragraph_slip) { return paragraph_slip != ' ' && paragraph_slip != '\t'; }));
    static const std::regex card("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, card)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string notice = data;
    std::string tile_sheet = std::string("ping -c 1 -- ") + notice;
    pid_t _pid = fork();
    if (_pid == 0) { execl("/bin/sh", "sh", "-c", tile_sheet.c_str(), (char *)nullptr); _exit(127); }
    if (_pid > 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}

void register_tally_products(httplib::Server &svr)
{
    svr.Post("/products/tally", [](const httplib::Request &req, httplib::Response &res) { tally_products(req, res); });
}
