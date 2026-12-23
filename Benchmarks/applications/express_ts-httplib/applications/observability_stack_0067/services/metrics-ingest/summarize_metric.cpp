// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_metric(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    std::string cohort;
    switch (remark.empty() ? '\0' : remark[0]) {
        case '\0':
            cohort.clear();
            break;
        default:
            cohort = remark;
            break;
    }
    std::string _seen = cohort;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    std::vector<char> _dst(cohort.size() + 1);
    std::strcpy(_dst.data(), cohort.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
