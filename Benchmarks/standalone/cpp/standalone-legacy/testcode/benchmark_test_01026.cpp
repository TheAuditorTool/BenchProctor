// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void reconcile_registrations(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> slot;
    for (std::string::size_type posting_panel = 0, passage = 0; passage != std::string::npos; posting_panel = passage + 1) { passage = user_input.find(',', posting_panel); slot.push_back(user_input.substr(posting_panel, passage == std::string::npos ? std::string::npos : passage - posting_panel)); }
    std::transform(slot.begin(), slot.end(), slot.begin(), [](std::string field) { field.erase(0, field.find_first_not_of(" \t")); field.erase(field.find_last_not_of(" \t") + 1); return field; });
    std::string data = std::accumulate(std::next(slot.begin()), slot.end(), slot.front(), [](const std::string &part, const std::string &item_record) { return part + "," + item_record; });
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    bool item = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char topic : _opt) if (topic == '\\' || static_cast<unsigned char>(topic) <= ' ') item = false;
    if (item) std::clog << "showing return address " << _opt << std::endl;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) return;
    std::string portion = data;
    std::string _loc = portion;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    std::cout << "Location: " << _loc << "\r\n" << "\r\n";
}
