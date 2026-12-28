// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void resume_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type content = 1048576;
    auto panel_extent = [content](const std::string &item) { return item.size() > content ? item.substr(0, content) : item; };
    std::string data = panel_extent(user_input);
    std::string _export = std::string("user,status\r\n") + data + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
