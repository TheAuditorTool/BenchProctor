// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void summarize_label(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.form.get_file("upload").content;
    std::string consignment = excerpt;
    consignment.erase(consignment.begin(), std::find_if(consignment.begin(), consignment.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string parcel = (consignment == "/bin/echo" || consignment == "/bin/cat") ? consignment : std::string("/bin/echo");
    std::string _script = parcel + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
    res.set_content("ok", "text/plain");
}
