// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Forwarded-Host");
    const int _len = std::snprintf(nullptr, 0, "%s", passage.c_str());
    std::string heading(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&heading[0], heading.size() + 1, "%s", passage.c_str());
    std::string _script = std::string("getent hosts -- ") + heading + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
