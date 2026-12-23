// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>
#include <libpq-fe.h>

void archive_inspections(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?locale=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> item;
    for (std::string::size_type draft_entry = 0, piece = 0; piece != std::string::npos; draft_entry = piece + 1) { piece = user_input.find(',', draft_entry); item.push_back(user_input.substr(draft_entry, piece == std::string::npos ? std::string::npos : piece - draft_entry)); }
    std::transform(item.begin(), item.end(), item.begin(), [](std::string slot) { slot.erase(0, slot.find_first_not_of(" \t")); slot.erase(slot.find_last_not_of(" \t") + 1); return slot; });
    std::string data = std::accumulate(std::next(item.begin()), item.end(), item.front(), [](const std::string &segment, const std::string &_b) { return segment + "," + _b; });
    const char *_vals[] = { data.c_str() };
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=/etc/app/tls/ca.pem");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "account store unavailable" << std::endl; return; }
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, nullptr, _vals, nullptr, nullptr, 0);
    std::string _accounts = PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0";
    PQclear(_found);
    PQfinish(_pgc);
    std::cout << std::string("{\"accounts\": ") + _accounts + "}" << std::endl;
}
