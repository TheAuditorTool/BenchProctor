// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void create_departments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> row = {user_input, std::string()};
    const auto draft_field = std::find_if(row.begin(), row.end(), [](const std::string &snapshot) { return !snapshot.empty(); });
    std::string data = draft_field != row.end() ? *draft_field : std::string();
    std::string fragment = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << fragment << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
