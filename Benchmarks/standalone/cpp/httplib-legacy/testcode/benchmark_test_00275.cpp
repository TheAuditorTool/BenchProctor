// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct RegisterUnit { virtual std::string combine_record() const = 0; virtual ~RegisterUnit() = default; };
struct TabletPiece : RegisterUnit { std::string record; explicit TabletPiece(const std::string &column_group) : record(column_group) {} std::string combine_record() const override { return record; } };

void close_articles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    TabletPiece note(user_input);
    const RegisterUnit &column = note;
    std::string data = column.combine_record();
    const std::string _opt = req.get_param_value("mirror");
    bool item = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char notice_record : _opt) if (notice_record == '\\' || static_cast<unsigned char>(notice_record) <= ' ') item = false;
    if (item) std::cout << "mirror=" << _opt << '\n';
    std::string _loc = data;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Refresh", std::string("0; url=") + _loc);
    res.set_content("ok", "text/plain");
}
