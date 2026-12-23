// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>

void archive_tenants(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const std::regex _opt_re("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "showing format " << _opt_kept << std::endl;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex subject("^[a-zA-Z0-9_.#\\-]+$");
    std::string sheet_unit = data.size() <= 256 && std::regex_match(data, subject) ? data : std::string("default");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string record = std::string("UPDATE users SET locked = 0 WHERE name = '") + sheet_unit + "'";
    PGresult *_pgr = PQexecParams(_pgc, record.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}
