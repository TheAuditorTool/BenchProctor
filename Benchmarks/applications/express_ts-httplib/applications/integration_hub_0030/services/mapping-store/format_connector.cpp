// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void format_connector(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.matches[1].str();
    std::string handshake;
    if (!phrase.empty()) handshake = phrase;
    std::string _joined = std::string("/var/app/data/") + handshake;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string paragraph = _resolved;
    res.set_file_content(paragraph);
}
