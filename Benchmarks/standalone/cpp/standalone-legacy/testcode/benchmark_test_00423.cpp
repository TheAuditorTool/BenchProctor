// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <regex>
#include <fstream>

static std::string settle_item(const std::string &sample_record) { std::string::size_type _b = sample_record.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? sample_record : sample_record.substr(_b); }

void hold_returns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    std::string _opt = _opt_env ? _opt_env : "";
    if (!_opt.empty() && (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r'))
        _opt.insert(_opt.begin(), '\'');
    std::string section_item;
    for (char phrase_slip : _opt) { if (phrase_slip == '"') section_item += '"'; section_item += phrase_slip; }
    std::ofstream record_sheet("/var/app/data/formats.csv", std::ios::app);
    record_sheet << "format,\"" << section_item << "\"" << std::endl;
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = settle_item(user_input);
    std::string passage_lot = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    if (std::FILE *_exp = std::fopen("/var/app/exports/users.csv", "a")) {
        std::fprintf(_exp, "%s,%s,%ld\n", "user", passage_lot.c_str(), static_cast<long>(std::time(nullptr)));
        std::fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    hold_returns(argc, argv);
    return 0;
}
