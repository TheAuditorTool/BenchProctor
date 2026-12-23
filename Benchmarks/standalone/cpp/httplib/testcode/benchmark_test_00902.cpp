// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ChronicleRow { virtual std::string lay_part() const = 0; virtual ~ChronicleRow() = default; };
struct PamphletStrip : ChronicleRow { std::string clause; explicit PamphletStrip(const std::string &block_extent) : clause(block_extent) {} std::string lay_part() const override { return clause; } };

void show_lots(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    PamphletStrip block(user_input);
    const ChronicleRow &excerpt = block;
    std::string data = excerpt.lay_part();
    std::string caption = std::string("/var/app/data/") + data;
    if (FILE *memo_entry = std::fopen(caption.c_str(), "w")) std::fclose(memo_entry);
    res.set_content("ok", "text/plain");
}
