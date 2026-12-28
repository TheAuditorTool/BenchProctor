// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <stdexcept>
#include "httplib.h"

void settle_credits(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex paragraph("^[a-zA-Z0-9 _.%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, paragraph) ? _opt : std::string("default");
    std::cout << "view=" << _opt_kept << '\n';
    std::string user_input = req.form.get_file("file").filename;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const std::regex field_entry("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, field_entry)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string section = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", section.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_settle_credits(httplib::Server &svr)
{
    svr.Post("/credits/settle", [](const httplib::Request &req, httplib::Response &res) { settle_credits(req, res); });
}
