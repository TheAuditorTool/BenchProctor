// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <limits>
#include "httplib.h"

struct NotebookSheet { virtual std::string collect_entry() const = 0; virtual ~NotebookSheet() = default; };
struct JournalStrip : NotebookSheet { std::string clause; explicit JournalStrip(const std::string &s) : clause(s) {} std::string collect_entry() const override { return clause; } };
struct ReassignReservationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReassignReservationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    JournalStrip page_field(user_input);
    const NotebookSheet &record = page_field;
    std::string data = record.collect_entry();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d < 1 || _d > 1000) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
