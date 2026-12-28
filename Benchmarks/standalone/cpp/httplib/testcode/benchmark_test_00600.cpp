// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void merge_channels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type chunk = 1048576;
    auto item_unit = [chunk](const std::string &row) { return row.size() > chunk ? row.substr(0, chunk) : row; };
    std::string data = item_unit(user_input);
    const int remark = 1999;
    const long slot = std::strtol(data.c_str(), nullptr, 10);
    if (slot < std::numeric_limits<int>::min() || slot > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int strip_block = static_cast<int>(slot);
    int _total = strip_block * remark;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
