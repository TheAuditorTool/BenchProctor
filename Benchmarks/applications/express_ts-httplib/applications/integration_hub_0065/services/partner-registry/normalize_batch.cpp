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

void normalize_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("X-Forwarded-For");
    std::string handshake;
    handshake.reserve(heading.size());
    for (char _c : heading) { if (_c == '\0') break; handshake.push_back(_c); }
    std::string _path = std::string("/var/app/data/") + handshake;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
