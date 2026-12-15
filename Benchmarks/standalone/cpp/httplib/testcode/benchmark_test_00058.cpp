// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>
#include <map>
#include "httplib.h"

struct PriceTeamsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceTeamsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
    unsigned short _xsubi[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long _token = nrand48(_xsubi);
    std::cout << "token for " << data << ": " << _token << std::endl;
    res.set_content("ok", "text/plain");
}
