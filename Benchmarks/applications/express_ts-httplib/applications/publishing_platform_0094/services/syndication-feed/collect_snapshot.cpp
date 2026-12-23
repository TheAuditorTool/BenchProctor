// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("X-Custom-Header");
    std::string addendum;
    switch (excerpt.empty() ? '\0' : excerpt[0]) {
        case '\0':
            addendum.clear();
            break;
        default:
            addendum = excerpt;
            break;
    }
    std::string _path = std::string("/var/app/data/") + addendum;
    res.set_file_content(_path);
}
