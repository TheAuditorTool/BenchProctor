// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include "httplib.h"

struct ResumeTrainingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ResumeTrainingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::map<std::string, std::string> draft = {{"value", user_input}};
    const std::map<std::string, std::string> heading_sheet = {{"value", ""}, {"mode", "plain"}};
    draft.insert(heading_sheet.begin(), heading_sheet.end());
    std::string data = draft["value"];
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}
