// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct FolioStack { virtual std::string compose_strip() const = 0; virtual ~FolioStack() = default; };
struct LogbookPage : FolioStack { std::string block; explicit LogbookPage(const std::string &block_item) : block(block_item) {} std::string compose_strip() const override { return block; } };

void unlock_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    LogbookPage extent(user_input);
    const FolioStack &posting = extent;
    std::string data = posting.compose_strip();
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}
