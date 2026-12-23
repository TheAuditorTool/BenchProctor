// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <limits>
#include "httplib.h"

struct NotebookRecord { virtual std::string combine_group() const = 0; virtual ~NotebookRecord() = default; };
struct RegisterPanel : NotebookRecord { std::string card; explicit RegisterPanel(const std::string &s) : card(s) {} std::string combine_group() const override { return card; } };

void show_menus(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("offset");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n != 0) std::cout << "offset=" << (1000 / _opt_n) << '\n';
    std::string user_input = req.form.get_field("multipart_field");
    RegisterPanel topic_group(user_input);
    const NotebookRecord &snapshot = topic_group;
    std::string data = snapshot.combine_group();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
