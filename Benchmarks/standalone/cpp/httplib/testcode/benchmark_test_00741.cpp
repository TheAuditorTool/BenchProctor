// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <vector>
#include <algorithm>
#include "httplib.h"

void suspend_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    const std::vector<std::string> outline = {user_input, std::string()};
    const auto sheet_line = std::find_if(outline.begin(), outline.end(), [](const std::string &fragment) { return !fragment.empty(); });
    std::string data = sheet_line != outline.end() ? *sheet_line : std::string();
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << data << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
