// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_header_value("User-Agent");
    std::string restock = notice;
    restock.erase(restock.begin(), std::find_if(restock.begin(), restock.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + restock + "\">" + restock + "</div>", "text/html");
}
