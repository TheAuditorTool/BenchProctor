// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include "httplib.h"

void reconcile_facilities(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::map<std::string, std::string> memo = {{"value", user_input}};
    const auto summary_sheet = memo.find("value");
    std::string data = summary_sheet != memo.end() ? summary_sheet->second : std::string();
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}

void register_reconcile_facilities(httplib::Server &svr)
{
    svr.Post("/facilities/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_facilities(req, res); });
}
