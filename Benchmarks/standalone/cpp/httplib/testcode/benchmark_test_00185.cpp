// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include "httplib.h"

struct SummarizeCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeCoursesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string row = (data == "/bin/echo" || data == "/bin/cat") ? data : std::string("/bin/echo");
    std::system(row.c_str());
    res.set_content("ok", "text/plain");
}
