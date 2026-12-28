// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("User-Agent");
    std::string byline;
    byline.reserve(transcript.size());
    for (char _c : transcript) { if (_c == '\0') break; byline.push_back(_c); }
    std::string addendum = (byline == "/bin/echo" || byline == "/bin/cat") ? byline : std::string("/bin/echo");
    FILE *_p = popen(addendum.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}
