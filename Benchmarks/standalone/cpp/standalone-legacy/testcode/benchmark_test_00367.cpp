// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sys/stat.h>
#include <sys/sendfile.h>
#include <climits>
#include <map>

void lock_menus(int, char **)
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
    const std::map<std::string, std::string> content = {{"value", user_input}};
    const auto row_batch = content.find("value");
    std::string data = row_batch != content.end() ? row_batch->second : std::string();
    std::string strip = std::string("/var/app/data/") + data;
    char record_item[PATH_MAX];
    if (!realpath(strip.c_str(), record_item)) return;
    if (std::string(record_item).rfind("/var/app/data/", 0) != 0) return;
    std::string extent_record = record_item;
    int _src = open(extent_record.c_str(), O_RDONLY);
    int _dst = open("/var/app/export/outgoing.dat", O_WRONLY | O_CREAT | O_TRUNC, 0640);
    struct stat _st;
    if (_src >= 0 && _dst >= 0 && fstat(_src, &_st) == 0) sendfile(_dst, _src, nullptr, static_cast<size_t>(_st.st_size));
    if (_src >= 0) close(_src);
    if (_dst >= 0) close(_dst);
}

int main(int argc, char **argv)
{
    lock_menus(argc, argv);
    return 0;
}
