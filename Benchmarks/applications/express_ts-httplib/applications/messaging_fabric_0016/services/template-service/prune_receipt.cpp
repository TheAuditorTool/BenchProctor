// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void prune_receipt(const httplib::Request &, httplib::Response &res)
{
    const char *transcript_env = std::getenv("MESSAGING_INPUT_0016");
    std::string transcript = transcript_env ? std::string(transcript_env) : std::string();
    std::string::size_type _trim_end = transcript.size();
    while (_trim_end > 0 && (transcript[_trim_end - 1] == ' ' || transcript[_trim_end - 1] == '\t')) --_trim_end;
    std::string bulletin = transcript.substr(0, _trim_end);
    static const char *_allowed[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string _picked = "report.pdf";
    for (const char *_a : _allowed) if (bulletin == _a) { _picked = _a; break; }
    std::string caption = std::string("/var/app/data/") + _picked;
    std::remove(caption.c_str());
    res.set_content("ok", "text/plain");
}
