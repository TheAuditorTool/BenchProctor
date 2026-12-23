// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }
struct JournalBatch { virtual std::string regroup_record() const = 0; virtual ~JournalBatch() = default; };
struct NotebookPiece : JournalBatch { std::string sample; explicit NotebookPiece(const std::string &panel_extent) : sample(panel_extent) {} std::string regroup_record() const override { return sample; } };

void unlock_warranties(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    NotebookPiece card(user_input);
    const JournalBatch &heading = card;
    std::string data = heading.regroup_record();
    int _port;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}
