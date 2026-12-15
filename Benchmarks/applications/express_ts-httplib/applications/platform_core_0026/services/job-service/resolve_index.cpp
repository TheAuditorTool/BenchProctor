// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void resolve_index(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.body;
    std::string persona = !note.empty() ? note : std::string();
    std::string _joined = std::string("/var/app/data/") + persona;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string handshake = _resolved;
    std::rename("/var/app/staging/upload.part", handshake.c_str());
    res.set_content("ok", "text/plain");
}
