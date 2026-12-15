// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void annotate_window(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", summary}};
    const auto _found_value = _lookup.find("value");
    std::string ledger = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string remittance = std::string("/var/app/data/") + ledger.substr(ledger.find_last_of('/') + 1);
    res.set_file_content(remittance);
}
