// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void publish_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_param_value("field");
    HeldValue _held(citation);
    const ValueSource &_vs = _held;
    std::string dunning = _vs.get();
    std::string remittance = dunning.size() <= 256 && std::regex_match(dunning, std::regex("^(config|data|index|schema)$")) ? dunning : std::string("config");
    std::string _path = std::string("/var/app/data/") + remittance;
    res.set_file_content(_path);
}
