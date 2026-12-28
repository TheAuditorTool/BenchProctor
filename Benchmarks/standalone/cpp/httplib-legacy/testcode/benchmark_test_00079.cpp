// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <chrono>
#include <map>
#include <cctype>
#include "httplib.h"

struct ReviewBudgetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewBudgetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::map<std::string, std::string> summary = {{"value", user_input}};
    const std::map<std::string, std::string> note_stack = {{"value", ""}, {"mode", "plain"}};
    summary.insert(note_stack.begin(), note_stack.end());
    std::string data = summary["value"];
    long long _token = std::chrono::duration_cast<std::chrono::microseconds>(std::chrono::system_clock::now().time_since_epoch()).count();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
