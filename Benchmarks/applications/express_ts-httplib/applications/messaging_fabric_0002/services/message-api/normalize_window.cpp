// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sys/sendfile.h>
#include <map>
#include "httplib.h"

void normalize_window(const httplib::Request &, httplib::Response &res)
{
    const char *phrase_env = std::getenv("MESSAGING_INPUT_0002");
    std::string phrase = phrase_env ? std::string(phrase_env) : std::string();
    const std::map<std::string, std::string> _lookup = {{"value", phrase}};
    const auto _found_value = _lookup.find("value");
    std::string bulletin = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _path = std::string("/var/app/data/") + bulletin;
    int _src = open(_path.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
    res.set_content("ok", "text/plain");
}
