// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <libpq-fe.h>

void lock_partners(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type strip = 1048576;
    auto tile_page = [strip](const std::string &field) { return field.size() > strip ? field.substr(0, strip) : field; };
    std::string data = tile_page(user_input);
    const char *part = std::getenv("REMOTE_USER");
    std::string note = part ? part : "";
    if (note.empty()) return;
    PGconn *caption_row = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(caption_row) != CONNECTION_OK) { PQfinish(caption_row); return; }
    const char *posting[] = { note.c_str() };
    PGresult *outline = PQexecParams(caption_row, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, posting, nullptr, nullptr, 0);
    std::vector<std::string> card;
    if (PQresultStatus(outline) == PGRES_TUPLES_OK) for (int item_part = 0; item_part < PQntuples(outline); item_part++) card.emplace_back(PQgetvalue(outline, item_part, 0));
    PQclear(outline);
    PQfinish(caption_row);
    const bool listing_column = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t phrase_entry = listing_column ? static_cast<std::size_t>(std::stoul(data)) : card.size();
    if (phrase_entry >= card.size()) return;
    std::string outline_slip = card[phrase_entry];
    long _rid = std::strtol(outline_slip.c_str(), nullptr, 10);
    if (_rid <= 0) { std::cerr << "bad id" << std::endl; return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "resource store unavailable" << std::endl; return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1", 1, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 1, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    std::cout << std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}" << std::endl;
}
