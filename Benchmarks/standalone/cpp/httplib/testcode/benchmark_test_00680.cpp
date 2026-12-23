// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

void list_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char cell) { return cell != ' ' && cell != '\t'; }));
    char _dst[16];
    std::string::size_type record_page = data.copy(_dst, sizeof(_dst) - 1);
    _dst[record_page] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
