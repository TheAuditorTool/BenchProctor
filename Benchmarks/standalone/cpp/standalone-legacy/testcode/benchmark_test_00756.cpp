// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

struct DocketBatch { virtual std::string prepare_group() const = 0; virtual ~DocketBatch() = default; };
struct LedgerLot : DocketBatch { std::string passage; explicit LedgerLot(const std::string &s) : passage(s) {} std::string prepare_group() const override { return passage; } };

void submit_positions(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LedgerLot record_strip(user_input);
    const DocketBatch &slot = record_strip;
    std::string data = slot.prepare_group();
    bool topic = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') topic = false;
    if (!topic) return;
    std::string portion = data;
    std::string _attr;
    for (char _c : portion) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}
