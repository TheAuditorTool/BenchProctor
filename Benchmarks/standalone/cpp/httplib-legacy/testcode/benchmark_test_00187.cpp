// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void notify_rosters(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type entry = 1048576;
    auto phrase_unit = [entry](const std::string &fragment) { return fragment.size() > entry ? fragment.substr(0, entry) : fragment; };
    std::string data = phrase_unit(user_input);
    const std::string _opt = req.get_param_value("callback");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "callback: " << _opt << std::endl;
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

void register_notify_rosters(httplib::Server &svr)
{
    svr.Post("/rosters/notify", [](const httplib::Request &req, httplib::Response &res) { notify_rosters(req, res); });
}
