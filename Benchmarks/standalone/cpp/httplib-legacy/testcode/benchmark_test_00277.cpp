// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include "httplib.h"

struct BookletGroup { virtual std::string rework_page() const = 0; virtual ~BookletGroup() = default; };
struct TabletLine : BookletGroup { std::string piece; explicit TabletLine(const std::string &quote_panel) : piece(quote_panel) {} std::string rework_page() const override { return piece; } };

void settle_loans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "showing view " << _opt_text.data() << std::endl;
    std::string user_input = req.get_header_value("X-Custom-Header");
    TabletLine record(user_input);
    const BookletGroup &column = record;
    std::string data = column.rework_page();
    char _dst[16];
    std::strcpy(_dst, data.c_str());
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
