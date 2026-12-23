// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void assign_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    auto cell = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = cell(user_input);
    std::size_t remark_sheet = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << remark_sheet << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}
