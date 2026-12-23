// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void export_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string summary = req.get_param_value("id");
    std::string parcel = summary;
    parcel.erase(parcel.begin(), std::find_if(parcel.begin(), parcel.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string _seen = parcel;
    for (char &_c : _seen) if (_c == '\r' || _c == '\n') _c = ' ';
    std::fprintf(stderr, "received %s\n", _seen.c_str());
    char *_dst = new char[parcel.size() + 1];
    std::strcpy(_dst, parcel.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
