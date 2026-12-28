// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Cookie");
    std::string rendition;
    for (std::string::size_type _i = 0; _i < remark.size(); ++_i) {
        if (remark[_i] == '%' && _i + 2 < remark.size()) {
            rendition.push_back((char)std::strtol(remark.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { rendition.push_back(remark[_i]); }
    }
    std::string _path = std::string("/var/app/data/") + rendition;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
