// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>
#include "httplib.h"

void approve_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> subject = {{"value", user_input}};
    const std::map<std::string, std::string> detail_unit = {{"value", ""}, {"mode", "plain"}};
    subject.insert(detail_unit.begin(), detail_unit.end());
    std::string data = subject["value"];
    std::string section = std::string("/var/app/data/") + data;
    if (FILE *_f = std::fopen(section.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}

void register_approve_credits(httplib::Server &svr)
{
    svr.Post("/credits/approve", [](const httplib::Request &req, httplib::Response &res) { approve_credits(req, res); });
}
