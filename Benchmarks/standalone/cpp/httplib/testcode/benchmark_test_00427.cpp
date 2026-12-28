// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void assign_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string heading_lot = data;
    if (!heading_lot.empty() && (heading_lot[0] == '=' || heading_lot[0] == '+' || heading_lot[0] == '-' || heading_lot[0] == '@' || heading_lot[0] == '\t' || heading_lot[0] == '\r')) heading_lot.insert(heading_lot.begin(), '\'');
    std::string field_card = "\"";
    for (char card_row : heading_lot) { if (card_row == '"') field_card += '"'; field_card += card_row; }
    field_card += '"';
    std::string _export = std::string("user,status\r\n") + field_card + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}

void register_assign_estimates(httplib::Server &svr)
{
    svr.Post("/estimates/assign", [](const httplib::Request &req, httplib::Response &res) { assign_estimates(req, res); });
}
