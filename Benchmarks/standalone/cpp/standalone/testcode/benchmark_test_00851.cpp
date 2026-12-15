// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <vector>
#include <sqlite3.h>

void reschedule_returns(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = user_input.find(_member);
    if (!user_input.empty() && user_input[0] == '{' && _member_at != std::string::npos) {
        data.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < user_input.size() && user_input[_pos] != '"'; ++_pos) {
            char _fc = user_input[_pos];
            if (_fc == '\\' && _pos + 1 < user_input.size()) {
                _fc = user_input[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            data.push_back(_fc);
        }
    }
    const char *_acl_user = std::getenv("REMOTE_USER");
    std::string _acl_who = _acl_user ? _acl_user : "";
    sqlite3 *_acl_db = nullptr;
    sqlite3_stmt *_acl_st = nullptr;
    if (_acl_who.empty() || sqlite3_open("app.db", &_acl_db) != SQLITE_OK) { sqlite3_close(_acl_db); return; }
    sqlite3_prepare_v2(_acl_db, "SELECT id FROM documents WHERE owner = ? ORDER BY id", -1, &_acl_st, nullptr);
    sqlite3_bind_text(_acl_st, 1, _acl_who.c_str(), -1, nullptr);
    std::vector<std::string> _owned_records;
    while (sqlite3_step(_acl_st) == SQLITE_ROW) { const unsigned char *_acl_id = sqlite3_column_text(_acl_st, 0); if (_acl_id) _owned_records.emplace_back(reinterpret_cast<const char *>(_acl_id)); }
    sqlite3_finalize(_acl_st);
    sqlite3_close(_acl_db);
    const bool _acl_digits = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t _position = _acl_digits ? static_cast<std::size_t>(std::stoul(data)) : _owned_records.size();
    if (_position >= _owned_records.size()) return;
    std::string arg = _owned_records[_position];
    long _doc_id = std::strtol(arg.c_str(), nullptr, 10);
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
