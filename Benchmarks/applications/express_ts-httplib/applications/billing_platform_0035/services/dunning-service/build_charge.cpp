// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void build_charge(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("Accept");
    std::string arrears;
    if (!subject.empty()) arrears = subject;
    std::string _path = std::string("/var/app/data/") + arrears;
    res.set_file_content(_path);
}
