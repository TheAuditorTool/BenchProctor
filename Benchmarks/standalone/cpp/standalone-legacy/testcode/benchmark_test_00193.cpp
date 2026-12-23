// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <curl/curl.h>
#include <libpq-fe.h>

static std::string gather_line(const std::string &entry) { std::string::size_type card_page = entry.find_first_not_of(" \t\r\n"); return card_page == std::string::npos ? entry : entry.substr(card_page); }

void publish_deliveries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *heading = std::getenv("CONTENT_LENGTH")) {
        long clause = std::strtol(heading, nullptr, 10);
        if (clause > 0 && clause < 1048576) {
            user_input.resize((size_t)clause);
            std::cin.read(&user_input[0], clause);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = gather_line(user_input);
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?view=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAINFO, "/etc/app/tls/ca.pem");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    const char *_vals[] = { data.c_str() };
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=/etc/app/certs/db-ca.pem");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "account store unavailable" << std::endl; return; }
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, nullptr, _vals, nullptr, nullptr, 0);
    std::string _accounts = PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0";
    PQclear(_found);
    PQfinish(_pgc);
    std::cout << std::string("{\"accounts\": ") + _accounts + "}" << std::endl;
}
