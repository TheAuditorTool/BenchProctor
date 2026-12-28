// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void collect_snapshot(const httplib::Request &, httplib::Response &res)
{
    const char *note_env = std::getenv("INTEGRATIONS_INPUT_0015");
    std::string note = note_env ? std::string(note_env) : std::string();
    std::string _cmd = std::string("ls -- ") + note;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}
