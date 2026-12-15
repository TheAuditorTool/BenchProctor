// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void publish_config(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("Cookie");
    std::ostringstream _builder;
    _builder << citation;
    std::string voucher = _builder.str();
    std::string _path = std::string("/var/app/data/") + voucher;
    res.set_file_content(_path);
}
