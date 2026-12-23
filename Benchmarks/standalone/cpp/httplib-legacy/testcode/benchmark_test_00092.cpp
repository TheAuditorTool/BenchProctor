// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct UnlockCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockCoursesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("file").filename;
    const std::vector<std::string> sheet = {user_input, std::string()};
    const auto text_strip = std::find_if(sheet.begin(), sheet.end(), [](const std::string &posting) { return !posting.empty(); });
    std::string data = text_strip != sheet.end() ? *text_strip : std::string();
    std::string field = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::string _export = std::string("user,status\r\n") + field + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
