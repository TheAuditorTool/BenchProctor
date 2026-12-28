// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <map>
#include "httplib.h"

void approve_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::map<std::string, std::string> summary = {{"value", user_input}};
    const std::map<std::string, std::string> note_part = {{"value", ""}, {"mode", "plain"}};
    summary.insert(note_part.begin(), note_part.end());
    std::string data = summary["value"];
    std::vector<char> _buf(8);
    std::memcpy(_buf.data(), "ticket:", 8);
    const char *_head = _buf.data();
    _buf.resize(8 + data.size());
    _head = _buf.data();
    std::memcpy(_buf.data() + 7, data.c_str(), data.size() + 1);
    std::cout << _head << std::endl;
    res.set_content("ok", "text/plain");
}
