// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void merge_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Accept");
    HeldValue _held(remark);
    const ValueSource &_vs = _held;
    std::string cohort = _vs.get();
    std::string gauge = cohort.size() <= 256 && std::regex_match(cohort, std::regex("^(config|data|index|schema)$")) ? cohort : std::string("config");
    std::string _path = std::string("/var/app/data/") + gauge;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", _path, _ec);
    res.set_content("ok", "text/plain");
}
