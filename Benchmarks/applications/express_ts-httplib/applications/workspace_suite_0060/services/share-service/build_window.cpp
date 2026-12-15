// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_window(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Cookie");
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string caption = remark.size() <= 256 && std::regex_match(remark, _re) ? remark : std::string("default");
    std::string _cmd = std::string("ls -- ") + caption;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
