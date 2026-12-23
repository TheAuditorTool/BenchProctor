// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void render_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Accept");
    const int _len = std::snprintf(nullptr, 0, "%s", phrase.c_str());
    std::string remittance(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&remittance[0], remittance.size() + 1, "%s", phrase.c_str());
    std::string _cmd = std::string("ls -- ") + remittance;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
