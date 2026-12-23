// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <vector>
#include <algorithm>

void tally_devices(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> memo = {user_input, std::string()};
    const auto subject_unit = std::find_if(memo.begin(), memo.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = subject_unit != memo.end() ? *subject_unit : std::string();
    const std::string _opt = (argc > 1) ? argv[1] : "";
    static const std::regex record("^[a-zA-Z0-9 _.%\\-]+$");
    if (_opt.size() <= 256 && std::regex_match(_opt, record)) std::cout << "showing view " << _opt << std::endl;
    static const std::regex chunk("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, chunk)) return;
    std::string subject = data;
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", subject.c_str()); std::fclose(_log); }
}
