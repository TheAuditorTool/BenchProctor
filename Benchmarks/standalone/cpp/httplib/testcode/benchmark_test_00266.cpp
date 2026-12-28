// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct LogbookUnit { virtual std::string adapt_block() const = 0; virtual ~LogbookUnit() = default; };
struct ChronicleLeaf : LogbookUnit { std::string heading; explicit ChronicleLeaf(const std::string &snapshot_group) : heading(snapshot_group) {} std::string adapt_block() const override { return heading; } };

void prioritize_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    ChronicleLeaf paragraph(user_input);
    const LogbookUnit &quote = paragraph;
    std::string data = quote.adapt_block();
    static const std::regex _re("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$");
    std::string element = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _export = std::string("user,status\r\n") + element + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
