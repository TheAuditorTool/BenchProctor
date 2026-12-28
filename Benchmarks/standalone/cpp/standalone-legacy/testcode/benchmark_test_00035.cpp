// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <libpq-fe.h>
#include <regex>

void resume_rosters(int argc, char **argv)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const std::regex _opt_re("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "sort order: " << _opt_kept << std::endl;
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + user_input + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}

int main(int argc, char **argv)
{
    resume_rosters(argc, argv);
    return 0;
}
