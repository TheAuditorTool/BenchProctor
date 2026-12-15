// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void fetch_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", tagline.c_str());
    std::string notice(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&notice[0], notice.size() + 1, "%s", tagline.c_str());
    std::string _script = std::string("getent hosts -- ") + notice + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
