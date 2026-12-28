// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void track_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    for (std::string::size_type sheet = 0; sheet < user_input.size(); ++sheet) {
        if (user_input[sheet] == '%' && sheet + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(sheet + 1, 2).c_str(), nullptr, 16));
            sheet += 2;
        } else { data.push_back(user_input[sheet]); }
    }
    std::string _attr;
    for (char _c : data) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}

void register_track_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/track/(.+)", [](const httplib::Request &req, httplib::Response &res) { track_estimates(req, res); });
}
