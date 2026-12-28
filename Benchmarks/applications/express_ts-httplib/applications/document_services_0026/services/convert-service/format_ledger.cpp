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

void format_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_param_value("field");
    std::string addendum;
    for (std::string::size_type _i = 0; _i < preface.size(); ++_i) {
        if (preface[_i] == '%' && _i + 2 < preface.size()) {
            addendum.push_back((char)std::strtol(preface.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { addendum.push_back(preface[_i]); }
    }
    std::string dossier = (addendum == "/bin/echo" || addendum == "/bin/cat") ? addendum : std::string("/bin/echo");
    std::string _script = dossier + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
