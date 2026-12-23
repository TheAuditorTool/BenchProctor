// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <climits>
#include "httplib.h"

struct LogbookGroup { virtual std::string convert_piece() const = 0; virtual ~LogbookGroup() = default; };
struct ChronicleRow : LogbookGroup { std::string excerpt; explicit ChronicleRow(const std::string &remark_part) : excerpt(remark_part) {} std::string convert_piece() const override { return excerpt; } };

void pin_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    ChronicleRow outline(user_input);
    const LogbookGroup &block = outline;
    std::string data = block.convert_piece();
    std::string notice = std::string("/var/app/data/") + data;
    char chunk_block[PATH_MAX];
    if (!realpath(notice.c_str(), chunk_block)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(chunk_block).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string clause = chunk_block;
    if (FILE *caption = std::fopen(clause.c_str(), "w")) std::fclose(caption);
    res.set_content("ok", "text/plain");
}
