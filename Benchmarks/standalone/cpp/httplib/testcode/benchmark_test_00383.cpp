// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

struct ChronicleExtent { virtual std::string convert_page() const = 0; virtual ~ChronicleExtent() = default; };
struct AlbumUnit : ChronicleExtent { std::string sheet; explicit AlbumUnit(const std::string &sentence_column) : sheet(sentence_column) {} std::string convert_page() const override { return sheet; } };
struct AssignClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void AssignClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_field("multipart_field");
    AlbumUnit caption(user_input);
    const ChronicleExtent &quote = caption;
    std::string data = quote.convert_page();
    const int _unit_cents = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _qty = static_cast<int>(_parsed);
    int _total = _qty * _unit_cents;
    std::cout << "total=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}
