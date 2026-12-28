// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void hold_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    const std::string _opt = req.get_param_value("callback");
    static const std::regex note("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, note)) std::cout << "callback: " << _opt << std::endl;
    std::string _loc = user_input;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
