// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <functional>
#include <sqlite3.h>

void duplicate_prescriptions(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    const char *_acl_user = std::getenv("REMOTE_USER");
    std::string _acl_who = _acl_user ? _acl_user : "";
    sqlite3 *_acl_db = nullptr;
    sqlite3_stmt *_acl_st = nullptr;
    if (_acl_who.empty() || sqlite3_open("app.db", &_acl_db) != SQLITE_OK) { sqlite3_close(_acl_db); return; }
    sqlite3_prepare_v2(_acl_db, "SELECT role FROM users WHERE name = ?", -1, &_acl_st, nullptr);
    sqlite3_bind_text(_acl_st, 1, _acl_who.c_str(), -1, nullptr);
    const unsigned char *_acl_role = sqlite3_step(_acl_st) == SQLITE_ROW ? sqlite3_column_text(_acl_st, 0) : nullptr;
    const bool _is_admin = _acl_role != nullptr && std::string(reinterpret_cast<const char *>(_acl_role)) == "admin";
    sqlite3_finalize(_acl_st);
    sqlite3_close(_acl_db);
    if (!_is_admin) return;
    long _doc_id = std::strtol(data.c_str(), nullptr, 10);
    if (_doc_id <= 0) { std::cerr << "bad id" << std::endl; return; }
    std::string _doc_path = "/var/app/documents/" + std::to_string(_doc_id) + ".pdf";
    int _dfd = open(_doc_path.c_str(), O_RDONLY | O_CLOEXEC);
    if (_dfd < 0) { std::cerr << "no such document" << std::endl; return; }
    std::string _pdf;
    char _chunk[4096];
    ssize_t _got;
    while ((_got = read(_dfd, _chunk, sizeof(_chunk))) > 0) _pdf.append(_chunk, static_cast<size_t>(_got));
    close(_dfd);
    std::cout << "Content-Type: application/pdf\r\n\r\n";
    std::cout.write(_pdf.data(), static_cast<std::streamsize>(_pdf.size()));
}
