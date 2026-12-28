// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.get_header_value("Authorization");
    std::string cohort = !heading.empty() ? heading : std::string();
    std::string gauge = (cohort == "/bin/echo" || cohort == "/bin/cat") ? cohort : std::string("/bin/echo");
    FILE *_p = popen(gauge.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
