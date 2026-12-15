// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <cctype>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void load_roster(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_header_value("X-Tag", "", 0);
    Payload _pd{summary};
    std::string restock = _pd.value;
    std::string _path = std::string("/var/app/data/") + restock;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
