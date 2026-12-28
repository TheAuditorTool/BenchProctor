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

void merge_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("id");
    std::string::size_type _trim_end = remark.size();
    while (_trim_end > 0 && (remark[_trim_end - 1] == ' ' || remark[_trim_end - 1] == '\t')) --_trim_end;
    std::string rendition = remark.substr(0, _trim_end);
    std::string _seen = rendition;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(rendition.c_str(), nullptr, 10);
    if (_span > sizeof(_buf)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const char *_eol = std::find(_buf, _buf + _span, '\n');
    std::cout << (_eol != _buf + _span ? "line" : "fragment") << std::endl;
    res.set_content("ok", "text/plain");
}
