// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void compact_header(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    std::string handshake;
    if (!preface.empty()) handshake = preface;
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << handshake << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
