// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_index(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("tags", 0);
    std::ostringstream _builder;
    _builder << preface;
    std::string arrears = _builder.str();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string remittance = arrears.size() <= 256 && std::regex_match(arrears, _re) ? arrears : std::string("default");
    std::string _path = std::string("/var/app/data/") + remittance;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
