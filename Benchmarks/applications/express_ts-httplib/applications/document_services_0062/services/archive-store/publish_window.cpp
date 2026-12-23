// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void publish_window(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("User-Agent");
    HeldValue _held(excerpt);
    const ValueSource &_vs = _held;
    std::string dossier = _vs.get();
    std::string _joined = std::string("/var/app/data/") + dossier;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = _resolved;
    res.set_file_content(addendum);
}
