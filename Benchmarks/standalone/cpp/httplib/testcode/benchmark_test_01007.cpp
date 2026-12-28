// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PamphletGroup { virtual std::string restate_batch() const = 0; virtual ~PamphletGroup() = default; };
struct AlbumStack : PamphletGroup { std::string tile; explicit AlbumStack(const std::string &s) : tile(s) {} std::string restate_batch() const override { return tile; } };

void track_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    AlbumStack sentence_tile(user_input);
    const PamphletGroup &element = sentence_tile;
    std::string data = element.restate_batch();
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
