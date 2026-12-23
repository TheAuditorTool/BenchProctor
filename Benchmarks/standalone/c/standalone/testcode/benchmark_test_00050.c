// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <regex.h>

void suspend_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t record = 0;
    for (; user_input[record] != '\0' && record < sizeof(data) - 1; ++record) data[record] = user_input[record];
    data[record] = '\0';
    regex_t subject_line;
    const char *detail = "config";
    if (regcomp(&subject_line, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&subject_line, data, 0, NULL, 0) == 0) detail = data;
        regfree(&subject_line);
    }
    char passage[512];
    snprintf(passage, sizeof(passage), "/var/app/data/%s", detail);
    int _fd = open(passage, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
