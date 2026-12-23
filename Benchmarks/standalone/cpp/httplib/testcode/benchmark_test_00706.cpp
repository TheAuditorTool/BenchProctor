// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include "httplib.h"

void reopen_payments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> page = {user_input, std::string()};
    const auto remark_slip = std::find_if(page.begin(), page.end(), [](const std::string &slot) { return !slot.empty(); });
    std::string data = remark_slip != page.end() ? *remark_slip : std::string();
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
