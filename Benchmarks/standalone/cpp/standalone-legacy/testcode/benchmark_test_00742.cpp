// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libpq-fe.h>

void price_campaigns(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    setenv("SSL_CERT_DIR", "/etc/app/tls/certs", 1);
    const char *_vals[] = { data.c_str() };
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=system");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "account store unavailable" << std::endl; return; }
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, nullptr, _vals, nullptr, nullptr, 0);
    std::string _accounts = PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0";
    PQclear(_found);
    PQfinish(_pgc);
    std::cout << std::string("{\"accounts\": ") + _accounts + "}" << std::endl;
}
