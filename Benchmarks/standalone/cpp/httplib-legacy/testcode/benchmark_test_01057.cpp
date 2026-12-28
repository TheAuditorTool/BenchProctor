// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <algorithm>
#include "httplib.h"

void list_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char note) { return note != ' ' && note != '\t'; }));
    std::string sheet_stack = data;
    if (!sheet_stack.empty() && (sheet_stack[0] == '=' || sheet_stack[0] == '+' || sheet_stack[0] == '-' || sheet_stack[0] == '@' || sheet_stack[0] == '\t' || sheet_stack[0] == '\r'))
        sheet_stack.insert(sheet_stack.begin(), '\'');
    std::string tile;
    for (char chunk_line : sheet_stack) { if (chunk_line == '"') tile += '"'; tile += chunk_line; }
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user,\"" << tile << "\",exported" << std::endl;
    res.set_content("ok", "text/plain");
}
