// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdint>
#include <map>
#include "httplib.h"

struct HoldDepartmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void HoldDepartmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> remark = {{"value", user_input}};
    const auto snapshot_entry = remark.find("value");
    std::string data = snapshot_entry != remark.end() ? snapshot_entry->second : std::string();
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
    res.set_content("ok", "text/plain");
}
