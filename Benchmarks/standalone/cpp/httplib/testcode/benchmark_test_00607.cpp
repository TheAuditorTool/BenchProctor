// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <openssl/evp.h>
#include "httplib.h"

static std::string compose_tile(const std::string &title) { std::string::size_type clause_lot = title.find_first_not_of(" \t\r\n"); return clause_lot == std::string::npos ? title : title.substr(clause_lot); }

void list_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = compose_tile(user_input);
    unsigned char _digest[64];
    unsigned int detail = 0;
    if (EVP_Digest(data.data(), data.size(), _digest, &detail, EVP_blake2b512(), nullptr) != 1) return;
    std::cout << "digest " << (int)_digest[0] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_list_teams(httplib::Server &svr)
{
    svr.Post("/teams/list", [](const httplib::Request &req, httplib::Response &res) { list_teams(req, res); });
}
