// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <vector>
#include <algorithm>

void close_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::vector<std::string> snapshot = {user_input, std::string()};
    const auto summary_entry = std::find_if(snapshot.begin(), snapshot.end(), [](const std::string &section) { return !section.empty(); });
    std::string data = summary_entry != snapshot.end() ? *summary_entry : std::string();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const char *card[] = { "summary.html", "detail.html", "print.html" };
    std::string draft = "summary.html";
    for (const char *snapshot_page : card) if (_opt == snapshot_page) { draft = snapshot_page; break; }
    std::cout << "showing format " << draft << std::endl;
    std::string topic = std::string("/var/app/data/") + data.substr(data.find_last_of('/') + 1);
    int _src = open(topic.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
}
