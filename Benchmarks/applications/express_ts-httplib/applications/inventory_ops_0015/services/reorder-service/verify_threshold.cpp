// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void verify_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_param_value("field");
    std::string backorder;
    switch (snippet.empty() ? '\0' : snippet[0]) {
        case '\0':
            backorder.clear();
            break;
        default:
            backorder = snippet;
            break;
    }
    std::string restock = std::string("/var/app/data/") + backorder.substr(backorder.find_last_of('/') + 1);
    std::ifstream _in(restock);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
