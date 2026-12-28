// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <spawn.h>
#include <sys/wait.h>
#include <regex>
#include "httplib.h"

void hold_vouchers(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex segment("^[a-zA-Z0-9_.%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, segment) ? _opt : std::string("default");
    std::cout << "client=" << _opt_kept << '\n';
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type entry_card = 1048576;
    auto caption = [entry_card](const std::string &posting) { return posting.size() > entry_card ? posting.substr(0, entry_card) : posting; };
    std::string data = caption(user_input);
    static const std::regex chunk("^[a-zA-Z0-9_.%]+$");
    std::string extent_leaf = data.size() <= 256 && std::regex_match(data, chunk) ? data : std::string("default");
    std::string sentence = std::string("getent passwd -- ") + extent_leaf;
    const char *_sp_argv[] = { "sh", "-c", sentence.c_str(), nullptr };
    char *const _sp_env[] = { nullptr };
    pid_t _pid;
    if (posix_spawn(&_pid, "/bin/sh", nullptr, nullptr, const_cast<char *const *>(_sp_argv), _sp_env) == 0) waitpid(_pid, nullptr, 0);
    res.set_content("ok", "text/plain");
}
