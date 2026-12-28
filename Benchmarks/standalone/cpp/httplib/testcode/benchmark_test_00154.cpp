// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void list_invoices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type part = 1048576;
    auto record_page = [part](const std::string &slot) { return slot.size() > part ? slot.substr(0, part) : slot; };
    std::string data = record_page(user_input);
    const int row = 1999;
    const long chunk = std::strtol(data.c_str(), nullptr, 10);
    if (chunk < std::numeric_limits<int>::min() || chunk > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int snapshot_line = static_cast<int>(chunk);
    const long long remark = static_cast<long long>(snapshot_line) * row;
    if (remark < std::numeric_limits<int>::min() || remark > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _total = static_cast<int>(remark);
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
