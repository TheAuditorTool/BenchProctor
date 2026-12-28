// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include "httplib.h"

void merge_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << user_input << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
