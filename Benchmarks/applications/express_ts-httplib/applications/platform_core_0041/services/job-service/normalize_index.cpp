// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void normalize_index(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("Referer");
    std::string persona = passage;
    persona.erase(std::remove(persona.begin(), persona.end(), '\0'), persona.end());
    std::string _cmd = std::string("ls -- ") + persona;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
