// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_config(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_param_value("tags", 0);
    std::string parcel = transcript;
    parcel.erase(std::remove(parcel.begin(), parcel.end(), '\0'), parcel.end());
    std::string consignment = (parcel == "/bin/echo" || parcel == "/bin/cat") ? parcel : std::string("/bin/echo");
    std::system(consignment.c_str());
    res.set_content("ok", "text/plain");
}
