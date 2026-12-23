// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_index(const httplib::Request &req, httplib::Response &res)
{
    std::string blurb = req.body;
    std::string inquiry = blurb;
    inquiry.erase(inquiry.begin(), std::find_if(inquiry.begin(), inquiry.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + inquiry + "\">" + inquiry + "</div>", "text/html");
}
