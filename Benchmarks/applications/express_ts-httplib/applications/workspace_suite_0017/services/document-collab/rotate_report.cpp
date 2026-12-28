// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_report(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Accept");
    std::string::size_type _trim_end = phrase.size();
    while (_trim_end > 0 && (phrase[_trim_end - 1] == ' ' || phrase[_trim_end - 1] == '\t')) --_trim_end;
    std::string footnote = phrase.substr(0, _trim_end);
    std::string _path = std::string("/var/app/data/") + footnote;
    res.set_file_content(_path);
}
