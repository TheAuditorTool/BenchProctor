// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libpq-fe.h>

void split_installments(int, char **)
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
    std::string data = !user_input.empty() ? user_input : std::string();
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
}
