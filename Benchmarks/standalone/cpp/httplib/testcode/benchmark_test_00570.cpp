// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct FolioExtent { virtual std::string adapt_row() const = 0; virtual ~FolioExtent() = default; };
struct LogbookSlip : FolioExtent { std::string excerpt; explicit LogbookSlip(const std::string &clause_piece) : excerpt(clause_piece) {} std::string adapt_row() const override { return excerpt; } };

void schedule_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    LogbookSlip slot(user_input);
    const FolioExtent &piece = slot;
    std::string data = piece.adapt_row();
    const long _unit_cents = 1999;
    long _qty = std::strtol(data.c_str(), nullptr, 10);
    if (_qty < 0 || _qty > 100000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    long _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
