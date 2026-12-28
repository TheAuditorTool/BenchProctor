// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct FolioStack { virtual std::string recast_page() const = 0; virtual ~FolioStack() = default; };
struct PamphletItem : FolioStack { std::string heading; explicit PamphletItem(const std::string &clause_stack) : heading(clause_stack) {} std::string recast_page() const override { return heading; } };
struct ConfirmKitsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ConfirmKitsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    PamphletItem outline_item(user_input);
    const FolioStack &paragraph_entry = outline_item;
    std::string data = paragraph_entry.recast_page();
    std::string title_record = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::string _export = std::string("user,status\r\n") + title_record + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
