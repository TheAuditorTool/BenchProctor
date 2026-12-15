// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <filesystem>
#include <sstream>
#include <cctype>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void build_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("X-Forwarded-For");
    HeldValue _held(remark);
    const ValueSource &_vs = _held;
    std::string transcript = _vs.get();
    std::string paragraph = std::string("/var/app/data/") + std::filesystem::path(transcript).filename().string();
    std::ifstream _in(paragraph);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
