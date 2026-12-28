// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void archive_threshold(const httplib::Request &, httplib::Response &res)
{
    const char *excerpt_env = std::getenv("IDENTITY_INPUT_0091");
    std::string excerpt = excerpt_env ? std::string(excerpt_env) : std::string();
    std::string persona;
    try { persona = excerpt.substr(excerpt.find_first_not_of(" \t")); } catch (const std::out_of_range &) { persona.clear(); }
    std::string _path = std::string("/var/app/data/") + persona;
    res.set_file_content(_path);
}
