// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include "httplib.h"

void summarize_header(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("User-Agent");
    const std::map<std::string, std::string> _lookup = {{"value", quotation}};
    const auto _found_value = _lookup.find("value");
    std::string transcript = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _seen = transcript;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_p = static_cast<char *>(std::malloc(transcript.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, transcript.c_str(), transcript.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::realloc(_p, _keep));
    if (_head == nullptr) { std::free(_p); return; }
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}
