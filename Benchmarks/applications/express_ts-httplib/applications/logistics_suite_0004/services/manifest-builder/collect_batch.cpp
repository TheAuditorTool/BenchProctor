// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_param_value("field");
    std::string consignment;
    consignment.reserve(excerpt.size());
    for (char _c : excerpt) { if (_c == '\0') break; consignment.push_back(_c); }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + consignment + "\">" + consignment + "</div>", "text/html");
}
