// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void validate_checkpoint(const httplib::Request &req, httplib::Response &res)
{
    std::string notice = req.get_param_value("tags", 0);
    std::ostringstream _builder;
    _builder << notice;
    std::string disbursement = _builder.str();
    std::string _path = std::string("/var/app/data/") + disbursement;
    res.set_file_content(_path);
}
