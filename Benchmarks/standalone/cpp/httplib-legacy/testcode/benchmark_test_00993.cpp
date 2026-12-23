// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <ctime>
#include <random>
#include <cctype>
#include "httplib.h"

struct TabletField { virtual std::string combine_field() const = 0; virtual ~TabletField() = default; };
struct TabletEntry : TabletField { std::string notice; explicit TabletEntry(const std::string &s) : notice(s) {} std::string combine_field() const override { return notice; } };

void restore_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    TabletEntry panel_unit(user_input);
    const TabletField &portion = panel_unit;
    std::string data = portion.combine_field();
    std::mt19937 record(static_cast<std::mt19937::result_type>(std::time(nullptr)));
    std::uniform_int_distribution<int> segment(0, 999999);
    int draft_unit = segment(record);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft_unit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_restore_lots(httplib::Server &svr)
{
    svr.Post("/lots/restore", [](const httplib::Request &req, httplib::Response &res) { restore_lots(req, res); });
}
