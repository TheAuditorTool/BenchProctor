// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct RestoreWorkordersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RestoreWorkordersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string clause = user_input;
    for (size_t page_stack = clause.find("../"); page_stack != std::string::npos; page_stack = clause.find("../", page_stack)) clause.erase(page_stack, 3);
    std::string outline = std::string("/var/app/data/") + clause;
    if (FILE *block = std::fopen(outline.c_str(), "w")) std::fclose(block);
    res.set_content("ok", "text/plain");
}
