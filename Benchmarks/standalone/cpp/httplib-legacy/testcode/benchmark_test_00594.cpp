// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <openssl/rand.h>
#include <cctype>
#include "httplib.h"

struct ArchiveSuppliersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ArchiveSuppliersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::ostringstream piece;
    piece << user_input;
    std::string data = piece.str();
    unsigned long long _token;
    if (RAND_priv_bytes(reinterpret_cast<unsigned char *>(&_token), sizeof(_token)) != 1) { res.status = 503; res.set_content("token generator unavailable", "text/plain"); return; }
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}
