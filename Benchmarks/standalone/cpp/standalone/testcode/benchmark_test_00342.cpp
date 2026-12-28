// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <libpq-fe.h>

void show_devices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *segment = std::getenv("REMOTE_USER");
    std::string notice_page = segment ? segment : "";
    if (notice_page.empty()) return;
    PGconn *element = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(element) != CONNECTION_OK) { PQfinish(element); return; }
    const char *portion_field[] = { notice_page.c_str() };
    PGresult *heading_leaf = PQexecParams(element, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, portion_field, nullptr, nullptr, 0);
    std::vector<std::string> topic_stack;
    if (PQresultStatus(heading_leaf) == PGRES_TUPLES_OK) for (int sentence_entry = 0; sentence_entry < PQntuples(heading_leaf); sentence_entry++) topic_stack.emplace_back(PQgetvalue(heading_leaf, sentence_entry, 0));
    PQclear(heading_leaf);
    PQfinish(element);
    const bool heading_batch = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t tile_line = heading_batch ? static_cast<std::size_t>(std::stoul(data)) : topic_stack.size();
    if (tile_line >= topic_stack.size()) return;
    std::string draft_group = topic_stack[tile_line];
    long _rid = std::strtol(draft_group.c_str(), nullptr, 10);
    if (_rid <= 0) { std::cerr << "bad id" << std::endl; return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "resource store unavailable" << std::endl; return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    std::cout << std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    show_devices(argc, argv);
    return 0;
}
