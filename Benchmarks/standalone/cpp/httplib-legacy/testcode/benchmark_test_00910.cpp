// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct NotebookSlip { std::string piece; };

void finalize_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    NotebookSlip posting_part{user_input};
    std::string data = posting_part.piece;
    const std::string _opt = req.get_param_value("width");
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    int _opt_rows = 20;
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = static_cast<int>(_opt_n);
    std::cout << "width=" << _opt_rows << '\n';
    int _last_digit = -1;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_finalize_portfolios(httplib::Server &svr)
{
    svr.Post("/portfolios/finalize", [](const httplib::Request &req, httplib::Response &res) { finalize_portfolios(req, res); });
}
