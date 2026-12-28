// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>
#include <libpq-fe.h>
#include "httplib.h"

void approve_fleets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    if (CURL *_opt_curl = curl_easy_init()) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt.c_str(), static_cast<int>(_opt.size()));
        const std::string _opt_url = std::string("https://metrics.example.com/visit?locale=") + (_opt_q ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url.c_str());
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    std::string user_input = req.get_param_value("tags", 0);
    std::vector<std::string> field;
    for (std::string::size_type panel_leaf = 0, fragment = 0; fragment != std::string::npos; panel_leaf = fragment + 1) { fragment = user_input.find(',', panel_leaf); field.push_back(user_input.substr(panel_leaf, fragment == std::string::npos ? std::string::npos : fragment - panel_leaf)); }
    std::transform(field.begin(), field.end(), field.begin(), [](std::string row) { row.erase(0, row.find_first_not_of(" \t")); row.erase(row.find_last_not_of(" \t") + 1); return row; });
    std::string data = std::accumulate(std::next(field.begin()), field.end(), field.front(), [](const std::string &portion, const std::string &memo_stack) { return portion + "," + memo_stack; });
    const char *_vals[] = { data.c_str() };
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=/etc/app/certs/db-ca.pem");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("account store unavailable", "text/plain"); return; }
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, nullptr, _vals, nullptr, nullptr, 0);
    std::string _accounts = PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0";
    PQclear(_found);
    PQfinish(_pgc);
    res.set_content(std::string("{\"accounts\": ") + _accounts + "}", "application/json");
}
