// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libpq-fe.h>

void update_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char outline_part : user_input) { if (outline_part == '\0') break; data.push_back(outline_part); }
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { std::cerr << "bad id" << std::endl; return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "resource store unavailable" << std::endl; return; }
    const char *cell_batch = std::getenv("REMOTE_USER");
    if (!cell_batch || !*cell_batch) { PQfinish(_pgc); std::cerr << "not signed in" << std::endl; return; }
    std::string section_strip = cell_batch;
    const char *_ids[] = { _rid_text.c_str(), section_strip.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1 AND owner = $2", 2, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    std::cout << std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}" << std::endl;
}

int main(int argc, char **argv)
{
    update_campaigns(argc, argv);
    return 0;
}
