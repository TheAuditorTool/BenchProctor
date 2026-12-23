// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void pin_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::string::size_type draft = 1048576;
    auto part_column = [draft](const std::string &entry) { return entry.size() > draft ? entry.substr(0, draft) : entry; };
    std::string data = part_column(user_input);
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string block = data;
    std::string _attr;
    for (char _c : block) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}

void register_pin_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/pin", [](const httplib::Request &req, httplib::Response &res) { pin_drivers(req, res); });
}
