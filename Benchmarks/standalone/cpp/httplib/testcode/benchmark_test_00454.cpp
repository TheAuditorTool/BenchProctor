// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct FolioCard { virtual std::string compose_row() const = 0; virtual ~FolioCard() = default; };
struct ChronicleExtent : FolioCard { std::string posting; explicit ChronicleExtent(const std::string &passage_extent) : posting(passage_extent) {} std::string compose_row() const override { return posting; } };

void rank_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    ChronicleExtent clause(user_input);
    const FolioCard &item = clause;
    std::string data = item.compose_row();
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << (_found ? *_found : '-') << std::endl;
    res.set_content("ok", "text/plain");
}
