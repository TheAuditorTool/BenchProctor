// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void render_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", passage}};
    const auto _found_value = _lookup.find("value");
    std::string persona = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = persona;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(persona.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
