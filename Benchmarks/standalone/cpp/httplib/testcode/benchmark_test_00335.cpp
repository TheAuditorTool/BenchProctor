// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <map>
#include "httplib.h"

void confirm_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::size_t topic = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << topic << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
