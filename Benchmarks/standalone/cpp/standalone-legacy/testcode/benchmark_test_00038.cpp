// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <numeric>
#include <iterator>
#include <fstream>
#include <regex>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void confirm_teams(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = cpp_own(user_input);
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex clause("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, clause) ? _opt : std::string("default");
    std::cout << "showing operator " << _opt_kept << std::endl;
    std::string panel_piece = data;
    if (!panel_piece.empty() && (panel_piece[0] == '=' || panel_piece[0] == '+' || panel_piece[0] == '-' || panel_piece[0] == '@' || panel_piece[0] == '\t' || panel_piece[0] == '\r')) panel_piece.insert(panel_piece.begin(), '\'');
    std::string page = "\"";
    for (char record : panel_piece) { if (record == '"') page += '"'; page += record; }
    page += '"';
    const std::vector<std::string> _fields = {"user", page, "exported"};
    std::string _row = std::accumulate(std::next(_fields.begin()), _fields.end(), _fields.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::ofstream _export("/var/app/data/export.csv", std::ios::app);
    _export << _row << '\n';
}
