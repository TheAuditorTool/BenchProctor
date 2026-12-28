// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void tally_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string::size_type note_group = user_input.size();
    while (note_group > 0 && (user_input[note_group - 1] == ' ' || user_input[note_group - 1] == '\t')) --note_group;
    std::string data = user_input.substr(0, note_group);
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
