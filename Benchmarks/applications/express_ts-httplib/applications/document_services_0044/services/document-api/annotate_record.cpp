// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void annotate_record(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_param_value("id");
    const std::map<std::string, std::string> _lookup = {{"value", phrase}};
    const auto _found_value = _lookup.find("value");
    std::string dossier = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = dossier;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(dossier.c_str(), nullptr, 10);
    std::cout.write(_buf, static_cast<std::streamsize>(_span));
    std::cout << std::endl;
    res.set_content("ok", "text/plain");
}
