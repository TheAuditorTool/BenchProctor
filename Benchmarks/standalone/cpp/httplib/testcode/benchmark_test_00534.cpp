// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct FolioGroup { virtual std::string lay_stack() const = 0; virtual ~FolioGroup() = default; };
struct AlbumEntry : FolioGroup { std::string block; explicit AlbumEntry(const std::string &content_tile) : block(content_tile) {} std::string lay_stack() const override { return block; } };

void pause_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    AlbumEntry strip(user_input);
    const FolioGroup &posting = strip;
    std::string data = posting.lay_stack();
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_agreements(httplib::Server &svr)
{
    svr.Post("/agreements/pause", [](const httplib::Request &req, httplib::Response &res) { pause_agreements(req, res); });
}
