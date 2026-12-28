// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <vector>
#include <libpq-fe.h>
#include "httplib.h"

void notify_partners(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::map<std::string, std::string> posting_piece = {{"value", user_input}};
    const std::map<std::string, std::string> topic_leaf = {{"value", ""}, {"mode", "plain"}};
    posting_piece.insert(topic_leaf.begin(), topic_leaf.end());
    std::string data = posting_piece["value"];
    std::string note_row = req.get_header_value("Cookie");
    std::string::size_type section_page = note_row.find("sid=");
    std::string field_row = section_page == std::string::npos ? std::string() : note_row.substr(section_page + 4, note_row.find(';', section_page) == std::string::npos ? std::string::npos : note_row.find(';', section_page) - section_page - 4);
    if (field_row.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *block_extent = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(block_extent) != CONNECTION_OK) { PQfinish(block_extent); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *remark_stack[] = { field_row.c_str() };
    PGresult *fragment_column = PQexecParams(block_extent, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, remark_stack, nullptr, nullptr, 0);
    std::vector<std::string> posting_stack;
    if (PQresultStatus(fragment_column) == PGRES_TUPLES_OK) for (int caption_extent = 0; caption_extent < PQntuples(fragment_column); caption_extent++) posting_stack.emplace_back(PQgetvalue(fragment_column, caption_extent, 0));
    PQclear(fragment_column);
    PQfinish(block_extent);
    const bool piece_tile = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t field_group = piece_tile ? static_cast<std::size_t>(std::stoul(data)) : posting_stack.size();
    if (field_group >= posting_stack.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string panel_field = posting_stack[field_group];
    long _rid = std::strtol(panel_field.c_str(), nullptr, 10);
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
