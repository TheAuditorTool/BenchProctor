// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void reschedule_surveys(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    std::string _opt = _opt_env ? _opt_env : "";
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    std::cout << "Set-Cookie: client=" << _opt << "; Secure; HttpOnly; SameSite=Strict; Path=/\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> summary;
    for (std::string::size_type block_entry = 0, column = 0; column != std::string::npos; block_entry = column + 1) { column = user_input.find(',', block_entry); summary.push_back(user_input.substr(block_entry, column == std::string::npos ? std::string::npos : column - block_entry)); }
    std::transform(summary.begin(), summary.end(), summary.begin(), [](std::string quote) { quote.erase(0, quote.find_first_not_of(" \t")); quote.erase(quote.find_last_not_of(" \t") + 1); return quote; });
    std::string data = std::accumulate(std::next(summary.begin()), summary.end(), summary.front(), [](const std::string &chunk_slip, const std::string &caption) { return chunk_slip + "," + caption; });
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    std::printf("Set-Cookie: session=%s; HttpOnly; SameSite=Strict; Path=/\r\n", _ckval.c_str());
    std::cout << "Content-Type: text/plain\r\n\r\n";
}
