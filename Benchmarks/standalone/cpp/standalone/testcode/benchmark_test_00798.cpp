// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <libpq-fe.h>
#include <regex>

void review_estimates(int argc, char **argv)
{
    std::string user_input;
    if (FILE *note_field = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), note_field)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(note_field);
    }
    const std::string _opt = (argc > 3) ? argv[3] : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "sort order=" << _opt_kept << '\n';
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    const char *sample_stack[1] = { user_input.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, sample_stack, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}

int main(int argc, char **argv)
{
    review_estimates(argc, argv);
    return 0;
}
