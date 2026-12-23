// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <map>
#include <vector>
#include "httplib.h"

void split_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> cell = {{"value", user_input}};
    const auto block_sheet = cell.find("value");
    std::string data = block_sheet != cell.end() ? block_sheet->second : std::string();
    const std::string _opt = req.get_param_value("lang");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "locale: " << _opt_text.data() << std::endl;
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
