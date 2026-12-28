// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <climits>
#include "httplib.h"

void build_bundle(const httplib::Request &, httplib::Response &res)
{
    const char *remark_env = std::getenv("INVENTORY_INPUT_0005");
    std::string remark = remark_env ? std::string(remark_env) : std::string();
    std::string restock = remark;
    restock.erase(std::remove(restock.begin(), restock.end(), '\0'), restock.end());
    std::string _joined = std::string("/var/app/data/") + restock;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string backorder = _resolved;
    std::remove(backorder.c_str());
    res.set_content("ok", "text/plain");
}
