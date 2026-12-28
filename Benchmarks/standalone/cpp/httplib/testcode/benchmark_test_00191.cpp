// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <map>
#include "httplib.h"

struct AssignContactsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignContactsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("User-Agent");
    std::map<std::string, std::string> note = {{"value", user_input}};
    const std::map<std::string, std::string> strip_item = {{"value", ""}, {"mode", "plain"}};
    note.insert(strip_item.begin(), strip_item.end());
    std::string data = note["value"];
    std::string notice = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string topic = std::string("/var/app/data/") + notice;
    std::remove(topic.c_str());
    res.set_content("ok", "text/plain");
}
