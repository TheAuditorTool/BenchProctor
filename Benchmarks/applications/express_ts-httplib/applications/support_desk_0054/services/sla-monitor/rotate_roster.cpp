// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("Origin");
    std::string inquiry;
    inquiry.reserve(footnote.size());
    for (char _c : footnote) { if (_c == '\0') break; inquiry.push_back(_c); }
    std::string _path = std::string("/var/app/data/") + inquiry;
    res.set_file_content(_path);
}
