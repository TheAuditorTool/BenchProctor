// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

struct VolumePage { std::string row; };

void hold_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    VolumePage passage_record{user_input};
    std::string data = passage_record.row;
    static const std::regex _re("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$");
    std::string title = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", title.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_hold_tours(httplib::Server &svr)
{
    svr.Post("/tours/hold", [](const httplib::Request &req, httplib::Response &res) { hold_tours(req, res); });
}
