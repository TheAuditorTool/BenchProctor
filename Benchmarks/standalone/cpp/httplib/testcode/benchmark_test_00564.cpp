// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct AlbumColumn { virtual std::string lay_entry() const = 0; virtual ~AlbumColumn() = default; };
struct LogbookPage : AlbumColumn { std::string column; explicit LogbookPage(const std::string &clause_lot) : column(clause_lot) {} std::string lay_entry() const override { return column; } };

void plan_prescriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    LogbookPage outline(user_input);
    const AlbumColumn &piece = outline;
    std::string data = piece.lay_entry();
    const std::string _opt = req.get_header_value("Referer");
    bool chunk_leaf = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char phrase : _opt) if (phrase == '\\' || static_cast<unsigned char>(phrase) <= ' ') chunk_leaf = false;
    if (chunk_leaf) std::cout << "return address=" << _opt << '\n';
    static const std::unordered_map<std::string, std::string> page = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto listing = page.find(data);
    if (listing == page.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string item_page = listing->second;
    std::string _loc = item_page;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
