// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

void reassign_receipts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int cell = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(cell > 0 ? static_cast<std::string::size_type>(cell) : 0, '\0');
    if (cell > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string excerpt_sheet = data;
    if (!excerpt_sheet.empty() && (excerpt_sheet[0] == '=' || excerpt_sheet[0] == '+' || excerpt_sheet[0] == '-' || excerpt_sheet[0] == '@' || excerpt_sheet[0] == '\t' || excerpt_sheet[0] == '\r')) excerpt_sheet.insert(excerpt_sheet.begin(), '\'');
    std::string snapshot_column = "\"";
    for (char slot_card : excerpt_sheet) { if (slot_card == '"') snapshot_column += '"'; snapshot_column += slot_card; }
    snapshot_column += '"';
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", snapshot_column.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
    res.set_content("ok", "text/plain");
}
