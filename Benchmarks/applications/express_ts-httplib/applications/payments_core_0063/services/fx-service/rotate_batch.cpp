// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.body;
    std::string ledger;
    if (!transcript.empty()) ledger = transcript;
    std::ostringstream _out;
    _out << "<main class=\"profile\"><h1>" << ledger << "</h1></main>";
    std::string _html = _out.str();
    res.set_content(_html, "text/html");
}
