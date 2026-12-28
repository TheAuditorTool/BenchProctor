// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libpq-fe.h>
#include "httplib.h"

struct FolioEntry { virtual std::string lay_extent() const = 0; virtual ~FolioEntry() = default; };
struct LogbookSlip : FolioEntry { std::string extent; explicit LogbookSlip(const std::string &s) : extent(s) {} std::string lay_extent() const override { return extent; } };
struct SubmitTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitTermsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    LogbookSlip topic_page(user_input);
    const FolioEntry &entry = topic_page;
    std::string data = entry.lay_extent();
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
