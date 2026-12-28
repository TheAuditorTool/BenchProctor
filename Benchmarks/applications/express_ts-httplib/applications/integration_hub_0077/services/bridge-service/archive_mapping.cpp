// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

struct Payload { std::string value; };

void archive_mapping(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("Referer");
    Payload _pd{excerpt};
    std::string handshake = _pd.value;
    std::string _joined = std::string("/var/app/data/") + handshake;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string passage = _resolved;
    std::ifstream _in(passage);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
