// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("User-Agent");
    std::string cohort;
    if (!remark.empty()) cohort = remark;
    std::string gauge = (cohort == "/bin/echo" || cohort == "/bin/cat") ? cohort : std::string("/bin/echo");
    FILE *_p = popen(gauge.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
