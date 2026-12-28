// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>

void split_partners(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "showing format " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const char *record = std::getenv("REMOTE_USER");
    std::string sentence_card = record ? record : "";
    if (sentence_card.empty()) return;
    PGconn *summary_line = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(summary_line) != CONNECTION_OK) { PQfinish(summary_line); return; }
    const char *listing_batch[] = { sentence_card.c_str() };
    PGresult *phrase_piece = PQexecParams(summary_line, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, listing_batch, nullptr, nullptr, 0);
    std::vector<std::string> paragraph_extent;
    if (PQresultStatus(phrase_piece) == PGRES_TUPLES_OK) for (int sentence_lot = 0; sentence_lot < PQntuples(phrase_piece); sentence_lot++) paragraph_extent.emplace_back(PQgetvalue(phrase_piece, sentence_lot, 0));
    PQclear(phrase_piece);
    PQfinish(summary_line);
    const bool column_strip = !user_input.empty() && user_input.size() <= 6 && user_input.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t block_stack = column_strip ? static_cast<std::size_t>(std::stoul(user_input)) : paragraph_extent.size();
    if (block_stack >= paragraph_extent.size()) return;
    std::string topic_sheet = paragraph_extent[block_stack];
    long _rid = std::strtol(topic_sheet.c_str(), nullptr, 10);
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

int main(int argc, char **argv)
{
    split_partners(argc, argv);
    return 0;
}
